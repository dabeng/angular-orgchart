import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartApi } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import assembly from './data/bicycle-parts.json';

interface Part { id: string; name: string; qty: number; sku?: string; children?: Part[] }

@Component({
  selector: 'demo-bicycle-parts', imports: [OrgChartComponent],
  template: `<label>Order size <select #batch (change)="order(+batch.value)">
      <option value="1">1 bicycle</option><option value="5">5 bicycles</option><option value="20">20 bicycles</option>
    </select></label><angular-orgchart [data]="data()" [options]="options()" (ready)="order(1, $event)" />
    <h3>Parts to pick</h3><ul>@for (part of parts(); track part) { <li>{{ part }}</li> }</ul>`
})
export class DemoBicycleParts extends InteractiveChart {
  readonly parts = signal<string[]>([]);
  constructor() { super(); this.data.set(assembly); this.options.set({ nodeContent: 'quantity' }); }
  order(batch: number, api: ChartApi = this.api) {
    const counts = new Map<string, number>();
    const visit = (part: Part, parents: number) => {
      const total = parents * part.qty;
      api.updateNode(part.id, { quantity: part === assembly ? `${total} ordered` : `${part.qty} per parent · ${total} total` });
      if (part.children) part.children.forEach(child => visit(child, total));
      else if (part.sku) counts.set(part.sku, (counts.get(part.sku) ?? 0) + total);
    };
    visit(assembly, batch);
    this.parts.set([...counts].map(([sku, count]) => `${sku}: ${count}`));
  }
}
