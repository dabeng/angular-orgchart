import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/local-datasource.json';
import { chartOptions } from '@demo-source/local-datasource.component';
import { GridPaper } from '@demo-source/grid-paper.directive';

@Component({
  selector: 'demo-local-datasource',
  imports: [OrgChartComponent, GridPaper],
  template: `
    <angular-orgchart gridPaper [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoLocalDatasource extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
