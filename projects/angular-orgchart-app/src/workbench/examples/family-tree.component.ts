import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/family-tree.json';
import { chartOptions } from '@demo-source/family-tree.component';

@Component({
  selector: 'demo-family-tree',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <img class="portrait" [src]="'demo/img/avatar/' + person.id + '.jpg'" alt=""><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoFamilyTree extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
