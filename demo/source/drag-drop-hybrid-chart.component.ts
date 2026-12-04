import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/drag-drop-hybrid-chart.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  draggable: true,
  verticalLevel: 3
};

@Component({
  selector: 'example-drag-drop-hybrid-chart',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoDragDropHybridChart {
  readonly data = team;
  readonly options = chartOptions;
}
