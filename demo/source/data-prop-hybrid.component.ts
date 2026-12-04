import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/data-prop-hybrid.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  verticalLevel: 5
};

@Component({
  selector: 'example-data-prop-hybrid',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoDataPropHybrid {
  readonly data = team;
  readonly options = chartOptions;
}
