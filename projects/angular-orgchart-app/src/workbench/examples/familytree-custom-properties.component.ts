import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/familytree-custom-properties.json';
import { chartOptions } from '@demo-source/familytree-custom-properties.component';

@Component({
  selector: 'demo-familytree-custom-properties',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div><small>{{ person.gender }} @if (person.ex) { · Ex } @if (person.adpoted || person.adopted) { · Adopted }</small>
    </ng-template>
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoFamilytreeCustomProperties extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
