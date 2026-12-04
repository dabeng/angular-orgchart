import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/expand-to-given-depth.json';

export const chartOptions: ChartOptions = {
  visibleLevel: 2,
  nodeContent: "title"
};

@Component({
  selector: 'example-expand-to-given-depth',
  imports: [OrgChartComponent],
  template: `
    <label>Depth <input #depth type="number" value="2" min="1"></label>
    <button (click)="expand(depth.valueAsNumber)">Apply depth</button>
    <angular-orgchart [data]="data" [options]="options()" />
  `
})
export class DemoExpandToGivenDepth {
  readonly data = team;
  readonly options = signal<ChartOptions>(chartOptions);

  expand(depth: number) {
    if (Number.isInteger(depth) && depth >= 1) this.options.set({ ...chartOptions, visibleLevel: depth });
  }
}
