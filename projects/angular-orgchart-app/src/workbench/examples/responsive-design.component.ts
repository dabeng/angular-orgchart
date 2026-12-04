import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/responsive-design.json';
import { chartOptions } from '@demo-source/responsive-design.component';

@Component({
  selector: 'demo-responsive-design',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoResponsiveDesign extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  constructor() {
    super();
    const screen = matchMedia('(max-width: 576px)');
    const update = () => this.setOptions({ verticalLevel: screen.matches ? 2 : 999 });
    update(); screen.addEventListener('change', update);
    this.destroyRef.onDestroy(() => screen.removeEventListener('change', update));
  }
}
