import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/options-horizontal-template.json';

export const chartOptions: ChartOptions = {
  direction: "l2r",
  nodeId: "key",
  nodeTitle: "label",
  nodeContent: "role",
  toggleSiblingsResp: true,
  pan: true,
  zoom: true,
  zoomoutLimit: 0.5,
  zoominLimit: 2,
  icons: {"theme":"fa-solid fa-sm","parentNode":"fa-user-tie","expandToUp":"fa-angles-up","collapseToDown":"fa-angles-down","collapseToLeft":"fa-angles-left","expandToRight":"fa-angles-right","collapsed":"fa-circle-plus","expanded":"fa-circle-minus"}
};

@Component({
  selector: 'example-options-horizontal-template',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <ng-template #personTemplate let-person>
      <div class="title" [title]="person.office"><img width="20" [src]="'img/avatar/' + person.avatar" alt=""> {{ person.label }}</div><div class="content">{{ person.role }}</div>
    </ng-template>
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoOptionsHorizontalTemplate {
  readonly data = team;
  readonly options = chartOptions;
}
