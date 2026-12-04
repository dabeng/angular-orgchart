import { Component, signal, inject } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource, type ChartNode } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { chartOptions } from '@demo-source/ajax-datasource.component';

@Component({
  selector: 'demo-ajax-datasource',
  imports: [OrgChartComponent],
  template: `
    @if (loading()) { <p role="status">Loading team…</p> }
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoAjaxDatasource extends ChartExample {
  readonly data = signal<ChartSource>([]);
  readonly options = signal<ChartOptions>(chartOptions);

  readonly loading = signal(true);
  constructor() {
    super();
    inject(HttpClient).get<ChartNode>('demo/source/data/company.json').pipe(takeUntilDestroyed()).subscribe({
      next: team => { this.replaceData(team); this.loading.set(false); },
      error: error => { this.error.set(error.message); this.loading.set(false); }
    });
  }
}
