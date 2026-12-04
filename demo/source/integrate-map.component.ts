import { Component, signal, computed, inject } from '@angular/core';
import { OrgChartComponent, type ChartNode, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/integrate-map.json';
import { DomSanitizer } from '@angular/platform-browser';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-integrate-map',
  imports: [OrgChartComponent],
  styles: `iframe { display: block; width: 100%; height: 250px; border: 0; }`,
  template: `
    <angular-orgchart (nodeClick)="selected.set($event)" [data]="data" [options]="options" />
    @if (map(); as url) { <iframe title="Selected office · OpenStreetMap" class="office-map" [src]="url"></iframe> }
  `
})
export class DemoIntegrateMap {
  readonly data = team;
  readonly options = chartOptions;

  readonly selected = signal<ChartNode | null>(null);
  private readonly sanitizer = inject(DomSanitizer);
  readonly map = computed(() => {
    const position = this.selected()?.['position'] ?? team.position;
    if (!Array.isArray(position) || position.length !== 2 || !position.every(Number.isFinite)) return null;
    const [lon, lat] = position.map(Number);
    const bounds = [lon - .12, lat - .08, lon + .12, lat + .08].join(',');
    return this.sanitizer.bypassSecurityTrustResourceUrl('https://www.openstreetmap.org/export/embed.html?bbox=' + bounds + '&marker=' + lat + ',' + lon);
  });
}
