import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/options-hybrid-navigation.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  verticalLevel: 3,
  visibleLevel: 3,
  toggleSiblingsResp: true,
  pan: true,
  zoom: true,
  minimap: true,
  zoomoutLimit: 0.5,
  zoominLimit: 2
};

@Component({
  selector: 'example-options-hybrid-navigation',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoOptionsHybridNavigation {
  readonly data = team;
  readonly options = chartOptions;
}
