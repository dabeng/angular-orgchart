import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/options-export-navigation.json';
import { chartOptions } from '@demo-source/options-export-navigation.component';

@Component({
  selector: 'demo-options-export-navigation',
  imports: [OrgChartComponent],
  styles: `
    :host ::ng-deep .delivery-chart [data-region="west"] .title { background-color: #176b55; }
    :host ::ng-deep .delivery-chart [data-region="west"] .content { border-color: #176b55; }
    :host ::ng-deep .delivery-chart [data-region="east"] .title { background-color: #a53f60; }
    :host ::ng-deep .delivery-chart [data-region="east"] .content { border-color: #a53f60; }
  `,
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoOptionsExportNavigation extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
