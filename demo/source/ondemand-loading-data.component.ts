import { Component, DestroyRef, signal, inject, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';
import team from './data/ondemand-loading-data.json';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  nodeId: "id"
};

@Component({
  selector: 'example-ondemand-loading-data',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
      @if (urls['descendants-' + person.id]) {
        <button [disabled]="requested().has('descendants-' + person.id)" (click)="load('descendants', person)">Load children</button>
      }
      @if (urls['ancestors-' + person.id]) {
        <button [disabled]="requested().has('ancestors-' + person.id)" (click)="load('ancestors', person)">Load ancestors</button>
      }
    </ng-template>
    @if (error()) { <p role="alert">{{ error() }}</p> }
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoOndemandLoadingData {
  readonly data = team;
  readonly options = chartOptions;

  readonly urls: Record<string, string> = {
    "ancestors-n1": "data/ancestors-n1.json",
    "descendants-n2": "data/descendants-n2.json",
    "descendants-n3": "data/descendants-n3.json"
  };
  readonly requested = signal(new Set<string>());
  readonly error = signal('');
  private readonly chart = viewChild.required(OrgChartComponent);
  private readonly destroyRef = inject(DestroyRef);
  private readonly http = inject(HttpClient);
  load(relation: 'descendants' | 'ancestors', person: ChartNode) {
    const key = relation + '-' + person['id'];
    const api = this.chart().api();
    const node = api?.chart?.querySelector<HTMLElement>('#' + CSS.escape(String(person['id'])));
    if (!api || !node || !this.urls[key] || this.requested().has(key)) return;
    this.error.set('');
    this.requested.update(previous => new Set(previous).add(key));
    this.http.get<ChartNode | ChartNode[]>(this.urls[key]).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: result => {
        if (Array.isArray(result)) api.addDescendants(result, node);
        else api.addAncestors(result, String(result['id']));
      },
      error: error => {
        this.error.set(error.message);
        this.requested.update(previous => { const next = new Set(previous); next.delete(key); return next; });
      }
    });
  }
}
