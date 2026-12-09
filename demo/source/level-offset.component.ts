import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/level-offset.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  createNode: (el, person) => {
    const shift = Number(person['levelOffset'] ?? 0) * 70;
    if (!shift) return;
    el.style.marginTop = shift + 'px';
    el.style.setProperty('--top', (-11 - shift) + 'px'); el.style.setProperty('--height', (9 + shift) + 'px');
    el.style.setProperty('--top-cross-point', (-13 - shift) + 'px'); el.style.setProperty('--height-cross-point', (11 + shift) + 'px');
  }
};

@Component({
  selector: 'example-level-offset',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoLevelOffset {
  readonly data = team;
  readonly options = chartOptions;
}
