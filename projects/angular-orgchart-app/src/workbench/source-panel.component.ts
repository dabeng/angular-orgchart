import { HttpClient } from '@angular/common/http';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import type { StandaloneSource } from './catalog';

@Component({
  selector: 'demo-source',
  template: `
    <section class="source-panel" aria-label="Source code">
      <header class="source-heading"><h3>Standalone Angular usage</h3><span>{{ file().endsWith('.json') ? 'JSON' : file().endsWith('.html') ? 'Angular template' : 'Angular · TypeScript' }}</span>
        <span class="copy-status" role="status">{{ status() }}</span><button [disabled]="!code()" (click)="copy()">Copy source</button></header>
      <details class="source-setup"><summary>Use this example in your app</summary>
        <p>Install <code>&#64;dabeng/angular-orgchart</code>. Copy each file to the path shown, then import the example component in your app and use its selector. The preview adds separate site controls.</p>
        @if (hasJsonImport()) { <p>Enable <code>resolveJsonModule</code> in your TypeScript compiler options for the local data import.</p> }
        @if (source().publicData?.length) { <p>Register <code>provideHttpClient()</code> from <code>&#64;angular/common/http</code> in your application providers. The JSON files under <code>public/</code> are served relative to your app’s base URL.</p> }
        @if (source().assets; as assets) {
          <p>Download these files into your app:</p>
          <ul>@for (path of assets; track path) { <li><a [href]="'demo/' + path" download>public/{{ path }}</a></li> }</ul>
          @if (headTags()) { <p>Load these dependencies in <code>src/index.html</code>:</p><pre class="setup-code">{{ headTags() }}</pre> }
        }
      </details>
      <div class="source-tabs" role="tablist" aria-label="Source files">
        @for (path of files(); track path; let i = $index) {
          <button role="tab" [id]="'source-tab-' + i" aria-controls="source-code" [attr.aria-selected]="file() === path"
            [tabIndex]="file() === path ? 0 : -1" (click)="active.set(path)" (keydown)="navigate($event, i)">{{ path.split('/').pop() }}</button>
        }
      </div>
      <small class="source-path">{{ source().publicData?.includes(file()) ? 'public/' : 'src/app/' }}{{ file() }}</small>
      <pre id="source-code" role="tabpanel" [attr.aria-labelledby]="'source-tab-' + files().indexOf(file())" tabindex="0"><code>{{ code() }}</code></pre>
    </section>`
})
export class SourcePanel {
  readonly source = input.required<StandaloneSource>();
  readonly files = computed(() => this.source().files);
  readonly hasJsonImport = computed(() => this.files().some(f => f.endsWith('.json') && !this.source().publicData?.includes(f)));
  readonly headTags = computed(() => (this.source().assets ?? []).flatMap(path => {
    if (path.endsWith('.js')) return [`<script defer src="${path}"></script>`];
    if (path.endsWith('.css')) return [`<link rel="stylesheet" href="${path}">`];
    return [];
  }).join('\n'));
  readonly active = signal('');
  readonly file = computed(() => this.files().includes(this.active()) ? this.active() : this.files()[0]);
  readonly code = signal('');
  readonly status = signal('');
  private readonly http = inject(HttpClient);
  constructor() {
    effect(onCleanup => {
      this.code.set(''); this.status.set('Loading source…');
      const subscription = this.http.get('demo/source/' + this.file(), { responseType: 'text' }).subscribe({
        next: text => { this.code.set(text); this.status.set(''); },
        error: err => this.status.set('Could not load source: ' + err.message)
      });
      onCleanup(() => subscription.unsubscribe());
    });
  }
  async copy() {
    const file = this.file();
    try { await navigator.clipboard.writeText(this.code()); if (this.file() === file) this.status.set('Copied'); }
    catch { if (this.file() === file) this.status.set('Clipboard unavailable. Select the code to copy it.'); }
  }
  navigate(event: KeyboardEvent, i: number) {
    const files = this.files();
    const next = ({ Home: 0, End: files.length - 1, ArrowLeft: (i + files.length - 1) % files.length, ArrowRight: (i + 1) % files.length } as Record<string, number>)[event.key];
    if (next === undefined) return;
    event.preventDefault(); this.active.set(files[next]);
    (event.currentTarget as HTMLElement).parentElement?.querySelectorAll('button')[next]?.focus();
  }
}
