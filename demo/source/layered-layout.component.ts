import { Component } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

@Component({
  selector: 'demo-layered-layout', imports: [OrgChartComponent],
  template: `<p>Focus Z to see its three managers; press Escape to clear. Collapse B and watch X and Y remain in place.
    A gap where two lines cross is not a junction.</p>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoLayeredLayout extends InteractiveChart {
  constructor() {
    super();
    this.options.set({ pan: true, zoom: true });
    this.data.set({ nodes: ['A', 'B', 'C', 'X', 'Y', 'Z'].map(id => ({ id, name: id })),
      edges: [{ from: 'A', to: 'X' }, { from: 'B', to: 'X' }, { from: 'B', to: 'Y' }, { from: 'C', to: 'Y' },
        { from: 'X', to: 'Z' }, { from: 'Y', to: 'Z' }, { from: 'A', to: 'Z' }] });
  }
}
