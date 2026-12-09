import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartApi, type ChartNode, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/edit-chart.json';

@Component({
  selector: 'example-edit-chart',
  imports: [OrgChartComponent],
  templateUrl: './edit-branch.html'
})
export class DemoEditChart {
  readonly data = team;
  readonly options: ChartOptions = {};
  readonly selected = signal<HTMLElement | null>(null);

  select(api: ChartApi | null, person: ChartNode) {
    this.selected.set(api?.chart?.querySelector<HTMLElement>('#' + CSS.escape(String(person['id']))) ?? null);
  }
  add(api: ChartApi, node: HTMLElement, relation: 'parent' | 'sibling' | 'child', name: string) {
    if (!name.trim()) return;
    const person = { id: crypto.randomUUID(), name: name.trim() };
    if (relation === 'child') api.addChildren(node, [person]);
    else if (relation === 'sibling') api.addSiblings(node, [person]);
    else api.addParent(node, person);
  }
}
