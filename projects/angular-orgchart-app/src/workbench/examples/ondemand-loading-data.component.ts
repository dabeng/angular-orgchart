import { Component, signal, inject } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource, type ChartNode } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/ondemand-loading-data.json';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { chartOptions } from '@demo-source/ondemand-loading-data.component';

@Component({
  selector: 'demo-ondemand-loading-data',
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
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoOndemandLoadingData extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  readonly urls: Record<string, string> = {
    "ancestors-n1": "demo/source/data/ancestors-n1.json",
    "descendants-n2": "demo/source/data/descendants-n2.json",
    "descendants-n3": "demo/source/data/descendants-n3.json"
  };
  readonly requested = signal(new Set<string>());
  private readonly http = inject(HttpClient);
  load(relation: 'descendants' | 'ancestors', person: ChartNode) {
    const key = relation + '-' + person['id'];
    if (this.requested().has(key)) return;
    this.requested.update(previous => new Set(previous).add(key));
    this.http.get<ChartNode | ChartNode[]>(this.urls[key]).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: result => this.run(() => {
        const node = this.element(person);
        if (!node) return;
        if (Array.isArray(result)) this.api()?.addDescendants(result, node);
        else this.api()?.addAncestors(result, String(result['id']));
      }),
      error: error => { this.error.set(error.message); this.requested.update(previous => { const next = new Set(previous); next.delete(key); return next; }); }
    });
  }
}
