import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/default-collapsed.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-default-collapsed',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoDefaultCollapsed {
  readonly data = team;
  readonly options = chartOptions;
}
