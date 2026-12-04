import { Component } from '@angular/core';
import { OrgChartComponent, type ChartApi, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';
import team from './data/center-on-selected-node.json';

export const chartOptions: ChartOptions = {
  visibleLevel: 2,
  pan: true,
  nodeContent: "title"
};

@Component({
  selector: 'example-center-on-selected-node',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart #chart [data]="data" [options]="options" (nodeClick)="center(chart.api(), $event)" />
  `
})
export class DemoCenterOnSelectedNode {
  readonly data = team;
  readonly options = chartOptions;

  center(api: ChartApi | null, person: ChartNode) {
    if (!api?.chart) return;
    const node = api.chart.querySelector('#' + CSS.escape(String(person['id'])));
    if (!node) return;
    const host = api.chartContainer.getBoundingClientRect(), box = node.getBoundingClientRect();
    const style = getComputedStyle(api.chart).transform;
    const matrix = new DOMMatrix(style === 'none' ? undefined : style);
    matrix.e += host.left + host.width / 2 - box.left - box.width / 2;
    matrix.f += host.top + host.height / 2 - box.top - box.height / 2;
    api.chart.style.transform = matrix.toString();
  }
}
