import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/options-export-navigation.json';

export const chartOptions: ChartOptions = {
  chartClass: "delivery-chart",
  direction: "b2t",
  nodeId: "key",
  nodeTitle: "employee",
  nodeContent: "role",
  pan: true,
  zoom: true,
  zoomoutLimit: 0.5,
  zoominLimit: 2,
  exportButton: true,
  exportButtonName: "Export PDF",
  exportFilename: "Regional-Delivery",
  exportFileextension: "pdf",
  exportScale: 2,
  createNode: (el, person) => { if (person['region']) el.dataset['region'] = String(person['region']); }
};

@Component({
  selector: 'example-options-export-navigation',
  imports: [OrgChartComponent],
  styles: `
    :host ::ng-deep .delivery-chart [data-region="west"] .title { background-color: #176b55; }
    :host ::ng-deep .delivery-chart [data-region="west"] .content { border-color: #176b55; }
    :host ::ng-deep .delivery-chart [data-region="east"] .title { background-color: #a53f60; }
    :host ::ng-deep .delivery-chart [data-region="east"] .content { border-color: #a53f60; }
  `,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoOptionsExportNavigation {
  readonly data = team;
  readonly options = chartOptions;
}
