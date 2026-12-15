import { Component, signal } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import assignments from './data/reorg-timeline.json';

@Component({
  selector: 'demo-reorg-timeline', imports: [OrgChartComponent],
  template: `<label>Organization as of <select #date (change)="snapshot(date.value)">
    <option>2025-03-31</option><option selected>2025-04-01</option><option>2025-07-01</option>
    </select></label><p>Studio reports to {{ managers() }}.</p>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoReorgTimeline extends InteractiveChart {
  readonly managers = signal('');
  constructor() { super(); this.snapshot('2025-04-01'); }
  snapshot(date: string) {
    const edges = assignments.filter(a => a.start <= date && (!a.end || date < a.end)).map(a => ({ from: a.manager, to: a.team }));
    const nodes = [...new Set(edges.flatMap(e => [e.from, e.to]))].map(id => ({ id, name: id }));
    this.data.set({ nodes, edges });
    this.managers.set(edges.filter(e => e.to === 'Studio').map(e => e.from).join(' and '));
  }
}
