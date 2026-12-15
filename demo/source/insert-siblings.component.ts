import { Component, signal } from '@angular/core';
import { OrgChartComponent, type SiblingPosition } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

@Component({
  selector: 'demo-insert-siblings', imports: [OrgChartComponent],
  template: `<button (click)="insert('before')">Insert before Design</button>
    <button (click)="insert('after')">Insert after Design</button>
    <p>Exported order: <output>{{ order() }}</output></p>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoInsertSiblings extends InteractiveChart {
  readonly order = signal('Platform → Design → Operations');
  private next = 1;
  constructor() {
    super();
    this.data.set({ id: 'director', name: 'Director', children: [
      { id: 'platform', name: 'Platform' }, { id: 'design', name: 'Design' }, { id: 'ops', name: 'Operations' }
    ] });
  }
  insert(position: SiblingPosition) {
    const design = this.api.chart!.querySelector<HTMLElement>('#design');
    if (!design) return;
    const teams = Array.from({ length: 2 }, () => ({ id: 'team-' + this.next, name: 'Team ' + this.next++ }));
    this.api.addSiblings(design, teams, position);
    const rows = this.api.getFlatDatasource();
    this.order.set(typeof rows === 'string' ? rows : rows.filter(r => r['parent_id'] === 'director').map(r => r['name']).join(' → '));
  }
}
