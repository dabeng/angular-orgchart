import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/options-hybrid-navigation.json';
import { chartOptions } from '@demo-source/options-hybrid-navigation.component';

@Component({
  selector: 'demo-options-hybrid-navigation',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoOptionsHybridNavigation extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
