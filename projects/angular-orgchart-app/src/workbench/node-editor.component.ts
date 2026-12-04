import { Component, computed, input, signal } from '@angular/core';
import type { ChartNode } from '@dabeng/angular-orgchart';
import type { ChartExample } from './chart-example';

@Component({
  selector: 'demo-node-editor',
  template: `
    <section class="edit-section" aria-label="Node editor">
      <header><strong>{{ selected() ? example().label(selected()!) : 'No node selected' }}</strong>
        @if (selected(); as node) { <span>ID {{ example().key(node) }}</span> }
        <button [disabled]="!selected()" (click)="example().center()">Center node</button>
      </header>
      <div class="edit-fields">
        @for (draft of drafts(); track $index; let i = $index) {
          <label>Name <input [value]="draft.name" (input)="update(i, 'name', $event)" aria-label="New node name"></label>
          <label>Title <input [value]="draft.title" (input)="update(i, 'title', $event)" aria-label="New node title"></label>
          @if (i) { <button (click)="removeRow(i)">Remove row</button> }
        }
        @if (batch()) { <button (click)="addRow()">Add node row</button><button (click)="reset()">Reset fields</button> }
        <button [disabled]="!selected() || !valid().length" (click)="add('children')">Add child</button>
        <button [disabled]="!selected() || !valid().length || isRoot()" (click)="add('siblings')">Add sibling</button>
        <button [disabled]="!selected() || valid().length !== 1 || !isRoot()" (click)="add('parent')">Add parent</button>
        <button [disabled]="!selected()" (click)="remove()">Remove branch</button>
        <label>Move to <select #target aria-label="Move target" [disabled]="!selected() || isRoot() || example().families()">
          <option value="">Select node</option>
          @if (selected() && !example().families()) {
            @for (row of example().rows(); track example().key(row)) {
              @if (example().key(row) !== example().key(selected()!)) {
                <option [value]="example().key(row)">{{ example().label(row) }}</option>
              }
            }
          }
        </select></label>
        <button [disabled]="!selected() || isRoot() || example().families()" (click)="move(target.value)">Move node</button>
      </div>
    </section>
  `
})
export class NodeEditor {
  readonly example = input.required<ChartExample>();
  readonly batch = input(false);
  readonly selected = computed(() => this.example().selected());
  readonly isRoot = computed(() => this.example().relations().parent?.exist === false);
  readonly drafts = signal([{ name: 'New colleague', title: 'Engineer' }]);
  readonly valid = computed(() => this.drafts().filter(d => d.name.trim()));
  reset() { this.drafts.set([{ name: 'New colleague', title: 'Engineer' }]); }
  addRow() { this.drafts.update(rows => [...rows, { name: '', title: '' }]); }
  removeRow(i: number) { this.drafts.update(rows => rows.filter((_, n) => n !== i)); }
  update(i: number, field: 'name' | 'title', event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.drafts.update(rows => rows.map((row, index) => i === index ? { ...row, [field]: value } : row));
  }
  add(kind: 'children' | 'siblings' | 'parent') {
    const ex = this.example(), api = ex.api(), person = this.selected();
    if (!api || !person) return;
    const el = ex.element(person)!;
    const { nodeId = 'id', nodeTitle = 'name', nodeContent = 'title' } = ex.options();
    const people = this.valid().map(d => ({ [nodeId]: crypto.randomUUID(), [nodeTitle]: d.name.trim(), [nodeContent]: d.title }));
    ex.run(() => {
      if (kind === 'parent') api.addParent(el, people[0]);
      else if (kind === 'children') api.addChildren(el, people);
      else api.addSiblings(el, people);
    });
  }
  remove() {
    const ex = this.example(), person = this.selected();
    if (person) ex.run(() => { ex.api()?.removeNodes(ex.element(person)!); ex.selected.set(null); });
  }
  move(target: string) {
    const ex = this.example(), person = this.selected();
    if (!person) return;
    ex.run(() => {
      if (!target) throw new Error('Choose a destination first.');
      const rows = ex.rows().map(n => ({ ...n }));
      const byId = new Map(rows.map(n => [ex.key(n), n]));
      const id = ex.key(person), node = byId.get(id);
      if (!node || node['parent_id'] == null) throw new Error('The root cannot be moved.');
      for (let ancestor: ChartNode | undefined = byId.get(target); ancestor; ancestor = ancestor['parent_id'] == null ? undefined : byId.get(String(ancestor['parent_id']))) {
        if (ex.key(ancestor) === id) throw new Error('A node cannot be moved into its own branch.');
      }
      node['parent_id'] = target;
      ex.replaceData(rows);
    });
  }
}
