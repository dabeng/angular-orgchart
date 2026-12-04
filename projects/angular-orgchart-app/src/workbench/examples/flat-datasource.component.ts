import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/flat-datasource.json';

@Component({
  selector: 'demo-flat-datasource',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoFlatDatasource extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>({});
}
