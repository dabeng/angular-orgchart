import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/minimap.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  pan: true,
  zoom: true,
  minimap: true
};

@Component({
  selector: 'example-minimap',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoMinimap {
  readonly data = team;
  readonly options = chartOptions;
}
