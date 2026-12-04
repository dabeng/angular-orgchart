import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/reload-data.json';
import team2 from '@demo-source/data/reload-team-2.json';
import team3 from '@demo-source/data/reload-team-3.json';
import { chartOptions } from '@demo-source/reload-data.component';

@Component({
  selector: 'demo-reload-data',
  imports: [OrgChartComponent],
  template: `
    <div class="demo-actions">@for (team of teams; track $index) { <button (click)="replaceData(team)">Chart {{ $index + 1 }}</button> }</div>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoReloadData extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  readonly teams = [team, team2, team3];
}
