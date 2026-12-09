import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/company.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  pan: true,
  zoom: true
};

@Component({
  selector: 'example-pan-zoom',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoPanZoom {
  readonly data = team;
  readonly options = chartOptions;
}
