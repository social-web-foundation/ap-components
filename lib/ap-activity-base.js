import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import './ap-object.js';
import './ap-actor-item.js';

// Base class for activity elements. Subclasses set `verb` (past tense,
// e.g. 'liked') and optionally `preposition` for the target
// (e.g. 'to' in "added X to Y").
export class ActivityPubActivityBase extends ActivityPubElement {

  static verb = 'did something with';
  static preposition = null;

  static styles = [super.styles, css`
    .activity {
      display: block;
      background: var(--_ap-color-surface);
      border: 1px solid var(--_ap-color-border);
      border-radius: var(--_ap-radius);
      padding: calc(var(--_ap-spacing) * 1.5);
    }
    .summary-line { margin: 0 0 var(--_ap-spacing); }
    .published { color: var(--_ap-color-muted); font-size: 0.875em; }
    /* Embedded object is inset, not a second bordered card. */
    ap-object {
      --ap-color-border: transparent;
      --ap-color-surface: transparent;
    }
  `];

  get actor() {
    return ActivityPubElement.first(this.as2, 'actor');
  }

  get object() {
    return ActivityPubElement.first(this.as2, 'object');
  }

  get target() {
    return ActivityPubElement.first(this.as2, 'target');
  }

  static labelOf(model) {
    if (!model) {
      return null;
    }
    return ActivityPubElement.text(model, 'name') ??
      ActivityPubElement.typeName(model) ??
      model.id ??
      null;
  }

  render() {
    if (this._error) {
      return html`<div class="activity" part="activity"><p>${this._error}</p></div>`;
    } else if (!this.as2) {
      return html`<div class="activity" part="activity"><div class="skeleton"></div></div>`;
    } else {
      const actorLabel = ActivityPubActivityBase.labelOf(this.actor);
      const objectLabel = ActivityPubActivityBase.labelOf(this.object);
      const targetLabel = ActivityPubActivityBase.labelOf(this.target);
      return html`
        <div class="activity" part="activity">
          ${this.summary
            ? html`<p class="summary-line" part="summary">${this.summary}</p>`
            : html`<p class="summary-line" part="summary">${actorLabel ?? 'Someone'} ${this.constructor.verb}${objectLabel ? html` ${objectLabel}` : ''}${(targetLabel && this.constructor.preposition) ? html` ${this.constructor.preposition} ${targetLabel}` : ''}</p>`}
          ${this.object
            ? html`<ap-object .as2=${this.object}></ap-object>`
            : ''}
          ${this.published
            ? html`<p class="published" part="published">${this.published}</p>`
            : ''}
        </div>
      `;
    }
  }
}
