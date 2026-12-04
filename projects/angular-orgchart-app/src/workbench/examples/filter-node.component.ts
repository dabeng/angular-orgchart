import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/filter-node.json';
import { chartOptions } from '@demo-source/filter-node.component';

@Component({
  selector: 'demo-filter-node',
  imports: [OrgChartComponent],
  template: `
    <label>Find matching branches <input #query type="search" (input)="filterNodes(query.value)" [value]="filter()"></label>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoFilterNode extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
