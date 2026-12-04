import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/custom-template.json';

@Component({
  selector: 'demo-custom-template',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <span class="badge">{{ person.office }}</span><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoCustomTemplate extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>({});
}
