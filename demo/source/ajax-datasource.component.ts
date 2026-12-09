import { Component, signal, inject } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-ajax-datasource',
  imports: [OrgChartComponent],
  template: `
    @if (loading()) { <p role="status">Loading team…</p> }
    @if (error()) { <p role="alert">{{ error() }}</p> }
    @if (data(); as team) { <angular-orgchart [data]="team" [options]="options" /> }
  `
})
export class DemoAjaxDatasource {
  readonly data = signal<ChartNode | undefined>(undefined);
  readonly error = signal('');
  readonly options = chartOptions;

  readonly loading = signal(true);
  constructor() {
    inject(HttpClient).get<ChartNode>('data/company.json').pipe(takeUntilDestroyed()).subscribe({
      next: team => { this.data.set(team); this.loading.set(false); },
      error: error => { this.error.set(error.message); this.loading.set(false); }
    });
  }
}
