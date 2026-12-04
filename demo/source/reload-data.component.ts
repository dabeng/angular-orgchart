import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import team from './data/reload-data.json';
import team2 from './data/reload-team-2.json';
import team3 from './data/reload-team-3.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-reload-data',
  imports: [OrgChartComponent],
  template: `
    <div class="actions">@for (team of teams; track $index) { <button (click)="data.set(team)">Chart {{ $index + 1 }}</button> }</div>
    <angular-orgchart [data]="data()" [options]="options" />
  `
})
export class DemoReloadData {
  readonly data = signal<ChartSource>(team);
  readonly options = chartOptions;

  readonly teams = [team, team2, team3];
}
