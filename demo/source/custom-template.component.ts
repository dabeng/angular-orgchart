import { Component } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import team from './data/custom-template.json';

@Component({
  selector: 'example-custom-template',
  imports: [OrgChartComponent],
  styles: `.badge { display: inline-block; font-size: 10px; background: #f5ecdf; border-radius: 4px; padding: 2px 5px; }`,
  template: `
    <ng-template #personTemplate let-person>
      <span class="badge">{{ person.office }}</span><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data" [nodeTemplate]="personTemplate" />
  `
})
export class DemoCustomTemplate {
  readonly data = team;
}
