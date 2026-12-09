import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/toggle-sibs-resp.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  toggleSiblingsResp: true
};

@Component({
  selector: 'example-toggle-sibs-resp',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoToggleSibsResp {
  readonly data = team;
  readonly options = chartOptions;
}
