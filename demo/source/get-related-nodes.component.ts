import { Component } from '@angular/core';
import { OrgChartComponent, type ChartApi, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';
import team from './data/get-related-nodes.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  verticalLevel: 4,
  visibleLevel: 6
};

@Component({
  selector: 'example-get-related-nodes',
  imports: [OrgChartComponent],
  styles: `
    :host ::ng-deep [data-relation] { outline: 2px solid; }
    [data-key=parent], :host ::ng-deep [data-relation=parent] { color: #145a93; }
    [data-key=children], :host ::ng-deep [data-relation=children] { color: #ba6532; }
    [data-key=siblings], :host ::ng-deep [data-relation=siblings] { color: #804694; }
  `,
  template: `
    <p>Select a node: <span data-key="parent">Parent</span> · <span data-key="children">Children</span> · <span data-key="siblings">Siblings</span></p>
    <angular-orgchart #chart [data]="data" [options]="options" (nodeClick)="highlight(chart.api(), $event)" />
  `
})
export class DemoGetRelatedNodes {
  readonly data = team;
  readonly options = chartOptions;

  highlight(api: ChartApi | null, person: ChartNode) {
    if (!api?.chart) return;
    api.chart.querySelectorAll<HTMLElement>('[data-relation]').forEach(n => delete n.dataset['relation']);
    const node = api.chart.querySelector<HTMLElement>('#' + CSS.escape(String(person['id'])));
    if (!node) return;
    const parent = api.getParent(node);
    if (parent) parent.dataset['relation'] = 'parent';
    api.getChildren(node).forEach(n => n.dataset['relation'] = 'children');
    api.getSiblings(node).forEach(n => n.dataset['relation'] = 'siblings');
  }
}
