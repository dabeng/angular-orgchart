import { DecimalPipe, JsonPipe, NgComponentOutlet } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { LucideArrowDown, LucideArrowLeft, LucideArrowRight, LucideArrowUp, LucideCheck, LucideCode, LucideDownload, LucideDynamicIcon, LucideExpand, LucideFocus, LucideMenu, LucideMinus, LucidePanelLeftClose, LucidePanelLeftOpen, LucideRefreshCw, LucideSearch, LucideZoomIn, LucideZoomOut } from '@lucide/angular';
import { demos } from './catalog';
import { DemoSelection, type DataTab } from './chart-example';
import { NodeEditor } from './node-editor.component';
import { SourcePanel } from './source-panel.component';
import { StandalonePreview } from './standalone-preview.component';

function demoAtLocation() {
  const key = location.hash.replace(/^#\/?/, '') || new URLSearchParams(location.search).get('demo');
  return demos.find(d => d.id === key) ?? demos[0];
}

@Component({
  selector: 'app-root',
  imports: [DecimalPipe, JsonPipe, NgComponentOutlet, NodeEditor, SourcePanel, StandalonePreview, LucideDynamicIcon, LucideCheck, LucideCode, LucideDownload, LucideExpand, LucideFocus, LucideMenu, LucideMinus, LucidePanelLeftClose, LucidePanelLeftOpen, LucideRefreshCw, LucideSearch, LucideZoomIn, LucideZoomOut],
  templateUrl: './workbench.component.html'
})
export class Workbench {
  readonly demos = demos;
  readonly active = signal(demoAtLocation());
  readonly current = inject(DemoSelection).current;
  readonly serial = signal(0);
  readonly search = signal('');
  readonly mobileOpen = signal(false);
  readonly collapsed = signal(false);
  readonly depth = signal(2);
  readonly theme = signal('green');
  readonly format = signal<'png' | 'pdf'>(this.active().id.includes('pdf') || this.active().id === 'options-export-navigation' ? 'pdf' : 'png');
  readonly directions = [['t2b', 'Top to bottom', LucideArrowDown], ['b2t', 'Bottom to top', LucideArrowUp], ['l2r', 'Left to right', LucideArrowRight], ['r2l', 'Right to left', LucideArrowLeft]] as const;
  readonly toggles = [['pan', 'Pan'], ['zoom', 'Zoom'], ['minimap', 'Minimap'], ['draggable', 'Drag and drop']] as const;
  readonly tabs: DataTab[] = ['Hierarchy', 'Flat records', 'Reporting path', 'Relation state', 'Datasource'];
  readonly graphTabs: DataTab[] = ['Graph', 'Relation state', 'Datasource'];
  readonly groups = computed(() => [...new Set(demos.map(d => d.category))].map(category => ({
    category, items: demos.filter(d => d.category === category && (d.name + d.id).toLowerCase().includes(this.search().toLowerCase().trim()))
  })).filter(group => group.items.length));

  constructor() {
    const navigate = () => {
      this.active.set(demoAtLocation()); this.serial.update(n => n + 1);
      this.mobileOpen.set(false); this.depth.set(2);
      this.format.set(this.active().id.includes('pdf') || this.active().id === 'options-export-navigation' ? 'pdf' : 'png');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', navigate);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('hashchange', navigate));
  }
  reload() { this.serial.update(n => n + 1); }
  toggle(key: typeof this.toggles[number][0], enabled: boolean) { this.current()?.setOptions({ [key]: enabled }); }
  layout(value: string) {
    this.current()?.setOptions({ compact: value === 'compact', verticalLevel: value === 'vertical' ? 2 : 999 });
  }
}
