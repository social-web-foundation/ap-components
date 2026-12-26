import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubEvent extends ActivityPubObjectBase {
  renderBody() {
    const start = this.as2?.startTime;
    const end = this.as2?.endTime;
    const fmt = (d) => (d instanceof Date) ? d.toISOString() : d;
    return html`
      ${super.renderBody()}
      ${start ? html`<p class="start-time" part="start-time">${fmt(start)}${end ? html` – ${fmt(end)}` : ''}</p>` : ''}
    `;
  }
}

customElements.define('ap-event', ActivityPubEvent);
