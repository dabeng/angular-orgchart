import { Component, DestroyRef, Directive, inject, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { OrgChartComponent } from './org-chart.component';

const onRemoval = vi.fn();
@Directive({ selector: '[trackRemoval]' })
class TrackRemoval { constructor() { inject(DestroyRef).onDestroy(onRemoval); } }

@Component({ imports: [OrgChartComponent, TrackRemoval], template: `
  <ng-template #label let-node><button trackRemoval (click)="select(node.name)">{{ node.name }}</button></ng-template>
  <angular-orgchart [data]="data" [nodeTemplate]="label" (nodeClick)="clicked.set($event['name'])" />` })
class TemplateHost {
  readonly chart = viewChild.required(OrgChartComponent);
  readonly data = { id: 'root', name: 'Root', children: [{ id: 'leaf', name: 'Leaf' }] };
  readonly clicked = signal<unknown>(null);
  readonly select = vi.fn();
}

describe('OrgChartComponent', () => {
  it('updates viewport options without replacing nodes or losing imperative edits', () => {
    const fixture = TestBed.createComponent(OrgChartComponent);
    const rows = Object.freeze([Object.freeze({ id: 2, parent_id: '0' }), Object.freeze({ id: 0 })]);
    fixture.componentRef.setInput('data', rows);
    fixture.componentRef.setInput('options', { zoom: false });
    fixture.detectChanges();
    const chart = fixture.componentInstance.api()!;
    const root = chart.chart!.querySelector<HTMLElement>('.node')!;
    chart.addChildren(root, [{ id: 3 }]);
    fixture.componentRef.setInput('options', { zoom: true });
    fixture.detectChanges();
    expect(chart.chart!.querySelector('.node')).toBe(root);
    expect(chart.getChildren(root).map(node => node.id)).toEqual(['2', '3']);
    expect(rows).toEqual([{ id: 2, parent_id: '0' }, { id: 0 }]);
    fixture.componentRef.setInput('data', { id: 'replacement' });
    fixture.detectChanges();
    expect(chart.getHierarchy()).toEqual({ id: 'replacement' });
    fixture.destroy();
    expect(chart.chart).toBeNull();
  });

  it('keeps template events live and disposes removed views', async () => {
    onRemoval.mockClear();
    const fixture = TestBed.createComponent(TemplateHost);
    fixture.detectChanges();
    const host = fixture.componentInstance;
    const chart = host.chart().api()!;
    const leaf = chart.chart!.querySelector<HTMLElement>('#leaf')!;
    leaf.querySelector('button')!.click();
    expect(host.select).toHaveBeenCalledWith('Leaf');
    expect(host.clicked()).toBe('Leaf');
    chart.removeNodes(leaf);
    await Promise.resolve();
    expect(onRemoval).toHaveBeenCalledTimes(1);
    fixture.destroy();
    expect(onRemoval).toHaveBeenCalledTimes(2);
  });
});
