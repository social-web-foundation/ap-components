import { ActivityPubObjectBase } from './ap-object-base.js';
import { ActivityPubElement } from './ap-element.js';
import { html } from 'lit';
import './ap-object.js';

export class ActivityPubRelationship extends ActivityPubObjectBase {
  renderBody() {
    const subject = this.as2?.subject?.first ?? this.as2?.subject ?? null;
    const object = ActivityPubElement.first(this.as2, 'object');
    const relationship = ActivityPubElement.first(this.as2, 'relationship');
    const label = (m) => ActivityPubElement.text(m, 'name') ??
      ActivityPubElement.typeName(m) ?? m?.id ?? '';
    return html`
      ${super.renderBody()}
      <p class="relationship" part="relationship">
        ${label(subject)} ${label(relationship)} ${label(object)}
      </p>
      ${subject ? html`<ap-object .as2=${subject}></ap-object>` : ''}
      ${object ? html`<ap-object .as2=${object}></ap-object>` : ''}
    `;
  }
}

customElements.define('ap-relationship', ActivityPubRelationship);
