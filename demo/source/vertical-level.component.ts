import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/vertical-level.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  verticalLevel: 3,
  visibleLevel: 4
};

@Component({
  selector: 'example-vertical-level',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoVerticalLevel {
  readonly data = team;
  readonly options = chartOptions;
}
