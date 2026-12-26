import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubPlace extends ActivityPubObjectBase {
  renderBody() {
    const latitude = this.as2?.latitude;
    const longitude = this.as2?.longitude;
    return html`
      ${super.renderBody()}
      ${(latitude !== undefined && longitude !== undefined)
        ? html`<p class="coordinates" part="coordinates">${latitude}, ${longitude}</p>`
        : ''}
    `;
  }
}

customElements.define('ap-place', ActivityPubPlace);
