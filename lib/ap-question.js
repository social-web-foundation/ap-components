import { ActivityPubObjectBase } from './ap-object-base.js';
import { ActivityPubElement } from './ap-element.js';
import { html } from 'lit';
import './ap-object.js';

export class ActivityPubQuestion extends ActivityPubObjectBase {
  renderBody() {
    const options = [
      ...(this.as2?.oneOf ?? []),
      ...(this.as2?.anyOf ?? []),
    ];
    const label = (m) => ActivityPubElement.text(m, 'name') ??
      ActivityPubElement.typeName(m) ?? m?.id ?? '';
    return html`
      ${super.renderBody()}
      ${options.length
        ? html`<ul class="options" part="options">
            ${options.map((option) => html`<li>${label(option)}</li>`)}
          </ul>`
        : ''}
    `;
  }
}

customElements.define('ap-question', ActivityPubQuestion);
