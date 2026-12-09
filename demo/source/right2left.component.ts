import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/bottom2top.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  direction: "r2l"
};

@Component({
  selector: 'example-right2left',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoRight2left {
  readonly data = team;
  readonly options = chartOptions;
}
