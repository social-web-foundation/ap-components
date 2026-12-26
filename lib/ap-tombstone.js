import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubTombstone extends ActivityPubObjectBase {
  renderBody() {
    const formerType = this.as2?.formerType?.first?.id ?? this.as2?.formerType;
    const deleted = this.as2?.deleted;
    const fmt = (d) => (d instanceof Date) ? d.toISOString() : d;
    return html`
      <p class="name" part="name">Deleted${formerType ? html` ${formerType.split('#').pop()}` : ''}</p>
      ${deleted ? html`<p class="deleted" part="deleted">${fmt(deleted)}</p>` : ''}
    `;
  }
}

customElements.define('ap-tombstone', ActivityPubTombstone);
