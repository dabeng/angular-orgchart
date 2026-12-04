import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/bottom2top.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  direction: "b2t"
};

@Component({
  selector: 'example-bottom2top',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoBottom2top {
  readonly data = team;
  readonly options = chartOptions;
}
