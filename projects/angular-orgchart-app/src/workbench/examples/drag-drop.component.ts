import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/drag-drop.json';
import { chartOptions } from '@demo-source/drag-drop.component';

@Component({
  selector: 'demo-drag-drop',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoDragDrop extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
