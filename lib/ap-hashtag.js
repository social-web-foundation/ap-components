import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubHashtag extends ActivityPubObjectBase {
  renderBody() {
    const href = this.as2?.href ?? this.url ?? this.as2?.id;
    const label = this.name ?? '';
    return html`
      ${href
        ? html`<a class="hashtag" part="hashtag" href="${href}">${label.startsWith('#') ? label : `#${label}`}</a>`
        : html`<span class="hashtag" part="hashtag">${label.startsWith('#') ? label : `#${label}`}</span>`}
    `;
  }
}

customElements.define('ap-hashtag', ActivityPubHashtag);
