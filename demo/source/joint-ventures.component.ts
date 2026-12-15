import { Component, signal } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import holdings from './data/joint-ventures.json';

@Component({
  selector: 'demo-joint-ventures', imports: [OrgChartComponent],
  template: `<label>Trace ownership from <select #who (change)="trace(who.value)">
      @for (id of investors; track id) { <option>{{ id }}</option> }</select></label>
    <p>Effective interest in Delta: <output>{{ interest() }}</output></p>
    <ul>@for (route of routes(); track route) { <li>{{ route }}</li> }</ul>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoJointVentures extends InteractiveChart {
  readonly investors = [...new Set(holdings.map(h => h.from))];
  readonly interest = signal('');
  readonly routes = signal<string[]>([]);
  private readonly percent = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 3 });
  constructor() {
    super();
    const nodes = [...new Set(holdings.flatMap(h => [h.from, h.to]))].map(id => ({ id, name: id }));
    this.data.set({ nodes, edges: holdings });
    this.trace(this.investors[0]);
  }
  trace(investor: string) {
    const routes: string[] = [];
    let total = 0;
    const visit = (id: string, names: string[], share: number) => {
      if (id === 'Delta') {
        total += share;
        routes.push(names.join(' → ') + ': ' + this.percent.format(share));
      } else for (const h of holdings.filter(h => h.from === id)) visit(h.to, [...names, h.to], share * h.percent / 100);
    };
    visit(investor, [investor], 1);
    this.routes.set(routes); this.interest.set(this.percent.format(total));
  }
}
