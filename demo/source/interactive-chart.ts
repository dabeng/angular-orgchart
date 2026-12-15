import { Directive, signal, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';

@Directive()
export abstract class InteractiveChart {
  readonly data = signal<ChartSource>({});
  readonly options = signal<ChartOptions>({});
  readonly chart = viewChild.required(OrgChartComponent);
  protected get api() { return this.chart().api()!; }
}
