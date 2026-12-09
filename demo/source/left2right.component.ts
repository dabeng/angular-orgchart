import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/bottom2top.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  direction: "l2r"
};

@Component({
  selector: 'example-left2right',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoLeft2right {
  readonly data = team;
  readonly options = chartOptions;
}
