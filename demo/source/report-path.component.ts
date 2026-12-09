import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartApi, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/filter-node.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-report-path',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .on-path { outline: 2px solid #ba6532; }`,
  template: `
    <button [disabled]="!selected()" (click)="draw(chart.api())">Draw reporting path</button>
    <button [disabled]="!path().length" (click)="clear()">Clear path</button>
    <p>{{ path().join(' → ') }}</p>
    <angular-orgchart #chart [data]="data" [options]="options" (nodeClick)="clear(); selected.set($event['id'])" />
  `
})
export class DemoReportPath {
  readonly data = team;
  readonly options = chartOptions;

  readonly selected = signal<unknown>(null);
  readonly path = signal<string[]>([]);
  private marked: HTMLElement[] = [];

  draw(api: ChartApi | null) {
    this.clear();
    if (!api?.chart) return;
    let node = api.chart.querySelector<HTMLElement>('#' + CSS.escape(String(this.selected())));
    while (node) {
      node.classList.add('on-path');
      this.marked.unshift(node);
      node = api.getParent(node);
    }
    this.path.set(this.marked.map(n => n.querySelector('.title')?.textContent ?? n.id));
  }
  clear() {
    this.marked.forEach(n => n.classList.remove('on-path'));
    this.marked = [];
    this.path.set([]);
  }
}
