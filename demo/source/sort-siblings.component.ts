import { Component, signal } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

@Component({
  selector: 'demo-sort-siblings', imports: [OrgChartComponent],
  template: `<p>Drag a team to either edge of a sibling. To change managers, enable center drops.</p>
    <label><input #allow type="checkbox" [checked]="options().draggable" (change)="reparent(allow.checked)"> Allow manager changes</label>
    <button (click)="showOrder()">Show current export order</button> <output>{{ order() }}</output>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoSortSiblings extends InteractiveChart {
  readonly order = signal('');
  constructor() {
    super();
    this.options.set({ sortableSiblings: true });
    this.data.set({ id: 'director', name: 'Director', children: [
      { id: 'platform', name: 'Platform', children: [{ id: 'api', name: 'API' }] },
      { id: 'design', name: 'Design' }, { id: 'ops', name: 'Operations' }
    ] });
  }
  reparent(draggable: boolean) { this.options.update(old => ({ ...old, draggable })); }
  showOrder() {
    const rows = this.api.getFlatDatasource();
    this.order.set(typeof rows === 'string' ? rows : rows.map(row => row['name']).join(' → '));
  }
}
