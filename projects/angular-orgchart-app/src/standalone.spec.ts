import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DemoEditChart } from '@demo-source/edit-chart.component';
import { DemoEditHybridChart } from '@demo-source/edit-hybrid-chart.component';
import { DemoFilterNode } from '@demo-source/filter-node.component';
import { DemoGetRelatedNodes } from '@demo-source/get-related-nodes.component';
import { DemoReportPath } from '@demo-source/report-path.component';
import { DemoAjaxDatasource } from '@demo-source/ajax-datasource.component';
import { DemoOndemandLoadingData } from '@demo-source/ondemand-loading-data.component';
import { DemoGetFlatDatasource } from '@demo-source/get-flat-datasource.component';
import { DemoIntegrateMap } from '@demo-source/integrate-map.component';
import { DemoExpandToGivenDepth } from '@demo-source/expand-to-given-depth.component';
import { DemoReorgTimeline } from '@demo-source/reorg-timeline.component';
import { DemoJointVentures } from '@demo-source/joint-ventures.component';
import { DemoBicycleParts } from '@demo-source/bicycle-parts.component';
import { DemoMultiParent } from '@demo-source/multi-parent.component';
import company from '@demo-source/data/company.json';
import children from '@demo-source/data/descendants-n2.json';
import ancestors from '@demo-source/data/ancestors-n1.json';

function render<T>(component: Type<T>) {
  const fixture = TestBed.createComponent(component);
  fixture.detectChanges();
  const host: HTMLElement = fixture.nativeElement;
  const all = (selector: string) => [...host.querySelectorAll<HTMLElement>(selector)];
  const click = (node: HTMLElement) => { node.click(); fixture.detectChanges(); };
  const action = (label: string) => click(all('button').find(n => n.textContent?.trim() === label)!);
  const input = (value: string) => {
    const field = host.querySelector('input')!;
    field.value = value; field.dispatchEvent(new Event('input')); fixture.detectChanges();
  };
  return { all, action, click, input, host, fixture };
}

describe('standalone Angular usage (without site services or styles)', () => {
  it('projects dated assignments and indirect equity without duplicating shared cards', () => {
    const timeline = render(DemoReorgTimeline);
    const api = timeline.fixture.componentInstance.chart().api()!;
    const managers = () => api.getParents(timeline.host.querySelector<HTMLElement>('#Studio')!).map(node => node.id);
    expect(managers()).toEqual(['Product', 'Design']);
    timeline.fixture.componentInstance.snapshot('2025-07-01');
    timeline.fixture.detectChanges();
    expect(managers()).toEqual(['Design']);
    const equity = render(DemoJointVentures);
    expect(equity.all('#Delta')).toHaveLength(1);
    expect(equity.host.textContent).toContain('52.5%');
    equity.fixture.componentInstance.trace('Beacon');
    equity.fixture.detectChanges();
    expect(equity.host.textContent).toContain('47.5%');
  });
  it('retains the last good graph on invalid JSON and updates repeated parts in place', () => {
    const graph = render(DemoMultiParent);
    const assistant = graph.all('#assistant')[0];
    graph.fixture.componentInstance.reload('{"nodes":[],"edges":[{"from":"a","to":"b"}]}');
    graph.fixture.detectChanges();
    expect(graph.host.textContent).toContain('Unknown graph edge endpoint');
    expect(graph.all('#assistant')[0]).toBe(assistant);
    const parts = render(DemoBicycleParts);
    const bolt = parts.all('#brake-bolt')[0];
    parts.fixture.componentInstance.order(5);
    parts.fixture.detectChanges();
    expect(parts.all('#brake-bolt')[0]).toBe(bolt);
    expect(parts.host.textContent).toContain('M5: 30');
  });
  for (const component of [DemoEditChart, DemoEditHybridChart]) {
    it(`adds, removes and resets a branch with ${component.name}`, () => {
      const { all, action, click } = render(component);
      const original = all('.node').length;
      click(all('.node')[0]); action('Add child');
      expect(all('.node')).toHaveLength(original + 1);
      click(all('.node').find(n => n.textContent?.includes('New colleague'))!); action('Remove branch');
      expect(all('.node')).toHaveLength(original);
      click(all('.node')[0]); action('Add parent'); action('Reset chart');
      expect(all('.node')).toHaveLength(original);
      expect(all('.node')[0].textContent).not.toContain('New colleague');
    });
  }
  it('keeps ancestors of matches and restores the chart when the filter is cleared', () => {
    const { all, input, host } = render(DemoFilterNode);
    const nodes = all('.node');
    const leaf = nodes.at(-1)!.querySelector('.title')!.textContent!;
    input(leaf);
    expect(all('.node.match')).toHaveLength(1);
    expect(all('.node').length).toBeGreaterThan(1);
    expect(all('.node').length).toBeLessThan(nodes.length);
    input('not-on-the-team'); expect(host.textContent).toContain('No matching nodes');
    input(''); expect(all('.node')).toHaveLength(nodes.length);
  });
  it('marks actual relatives and traces a selection back to the root', () => {
    const related = render(DemoGetRelatedNodes);
    related.click(related.all('.node')[1]);
    expect(related.all('[data-relation=parent]')[0]).toBe(related.all('.node')[0]);
    expect(related.all('[data-relation=siblings]').length).toBeGreaterThan(0);
    const report = render(DemoReportPath);
    report.click(report.all('.node').at(-1)!); report.action('Draw reporting path');
    expect(report.all('.on-path')[0]).toBe(report.all('.node')[0]);
    expect(report.all('.on-path').length).toBeGreaterThan(1);
    report.action('Clear path'); expect(report.all('.on-path')).toHaveLength(0);
  });
  it('binds HTTP results and only fetches extra branches when requested', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const http = TestBed.inject(HttpTestingController);
    const ajax = render(DemoAjaxDatasource);
    http.expectOne('data/company.json').flush(company);
    ajax.fixture.detectChanges();
    expect(ajax.all('.node')[0].textContent).toContain(company.name);
    const demand = render(DemoOndemandLoadingData);
    http.expectNone('data/descendants-n2.json');
    demand.action('Load children');
    http.expectOne('data/descendants-n2.json').flush(children);
    demand.fixture.detectChanges();
    expect(demand.all('.node').some(n => n.id === children[0].id)).toBe(true);
    demand.action('Load ancestors');
    http.expectOne('data/ancestors-n1.json').flush(ancestors);
    demand.fixture.detectChanges();
    expect(demand.all('.node')[0].id).toBe(ancestors.id);
    http.verify();
  });
  it('takes a flat snapshot of list markup, changes expansion depth and updates the office marker', () => {
    const flat = render(DemoGetFlatDatasource);
    flat.action('Inspect flat records');
    const rows = JSON.parse(flat.all('pre')[0].textContent!);
    expect(rows.find((n: { id: string }) => n.id === 'n2').parent_id).toBe('n1');
    const depth = render(DemoExpandToGivenDepth);
    const collapsed = depth.all('.hidden').length;
    depth.input('20'); depth.action('Apply depth');
    expect(depth.all('.hidden').length).toBeLessThan(collapsed);
    const map = render(DemoIntegrateMap);
    const marker = () => new URL(map.all('iframe')[0].getAttribute('src')!).searchParams.get('marker');
    expect(marker()).toBe('41.878114,-87.629798');
    map.click(map.all('.node')[1]); expect(marker()).toBe('42.331427,-83.045754');
  });
});
