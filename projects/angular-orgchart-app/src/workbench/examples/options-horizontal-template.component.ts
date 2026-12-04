import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/options-horizontal-template.json';
import { chartOptions } from '@demo-source/options-horizontal-template.component';

@Component({
  selector: 'demo-options-horizontal-template',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <div class="title" [title]="person.office"><img width="20" [src]="'demo/img/avatar/' + person.avatar" alt=""> {{ person.label }}</div><div class="content">{{ person.role }}</div>
    </ng-template>
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoOptionsHorizontalTemplate extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
