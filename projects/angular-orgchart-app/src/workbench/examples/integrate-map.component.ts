import { Component, signal, computed, inject } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/integrate-map.json';
import { DomSanitizer } from '@angular/platform-browser';
import { chartOptions } from '@demo-source/integrate-map.component';

@Component({
  selector: 'demo-integrate-map',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
    @if (map(); as url) { <iframe title="Selected office · OpenStreetMap" class="office-map" [src]="url"></iframe> }
  `
})
export class DemoIntegrateMap extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  private readonly sanitizer = inject(DomSanitizer);
  readonly map = computed(() => {
    const position = this.selected()?.['position'] ?? team.position;
    if (!Array.isArray(position) || position.length !== 2 || !position.every(Number.isFinite)) return null;
    const [lon, lat] = position.map(Number);
    const bounds = [lon - .12, lat - .08, lon + .12, lat + .08].join(',');
    return this.sanitizer.bypassSecurityTrustResourceUrl('https://www.openstreetmap.org/export/embed.html?bbox=' + bounds + '&marker=' + lat + ',' + lon);
  });
}
