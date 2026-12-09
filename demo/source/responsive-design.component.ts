import { Component, DestroyRef, inject, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/responsive-design.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-responsive-design',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options()" />
  `
})
export class DemoResponsiveDesign {
  readonly data = team;
  readonly options = signal<ChartOptions>(chartOptions);

  constructor() {
    const screen = matchMedia('(max-width: 576px)');
    const update = () => this.options.set({ ...chartOptions, verticalLevel: screen.matches ? 2 : 999 });
    update(); screen.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() => screen.removeEventListener('change', update));
  }
}
