import { Component, signal } from '@angular/core';
import { OrgChartComponent, type GraphEdge } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import roster from './data/global-reporting.json';

@Component({
  selector: 'demo-global-reporting', imports: [OrgChartComponent],
  template: `<label>Reporting view <select #view (change)="switchView(view.value === 'dual')">
    <option value="region">Regional chain</option><option value="dual">Regional and functional</option>
    </select></label><p>Shanghai R&amp;D reports to {{ managers() }}.</p>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoGlobalReporting extends InteractiveChart {
  readonly managers = signal('China GM');
  constructor() {
    super();
    this.options.set({ edgeTypes: { regional: { label: 'Regional' }, functional: { label: 'Functional', lineStyle: 'dashed' } } });
    this.data.set(roster);
  }
  switchView(dual: boolean) {
    const edges: GraphEdge[] = [];
    for (const role of roster) {
      if (role.parent_id) edges.push({ from: role.parent_id, to: role.id, kind: 'regional' });
      if (dual && role.functional) edges.push({ from: role.functional, to: role.id, kind: 'functional' });
    }
    this.managers.set(edges.filter(e => e.to === 'shanghai').map(e => roster.find(r => r.id === e.from)!.name).join(' and '));
    // Both views come from one roster. Tree-only settings cannot be used in the graph projection.
    if (dual) this.options.update(o => ({ ...o, direction: 't2b', draggable: false, compact: false, verticalLevel: 0 }));
    this.data.set(dual ? { nodes: roster.map(({ id, name }) => ({ id, name })), edges } : roster);
  }
}
