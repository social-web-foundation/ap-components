import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import './ap-object.js';

export class ActivityPubCreateActivity extends ActivityPubElement {

  constructor() {
    super();
  }

  static styles = [super.styles, css`
  .create-activity {
    display: block;
  }
  `];

  render() {
    if (this._error) {
      return html`
      <div class="create-activity">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <div class="create-activity">
        <p>Loading...</p>
      </div>
    `;
    } else {
      return html`
        <div class="create-activity">
        ${(ActivityPubElement.first(this.as2, 'object'))
        ? html`<ap-object .as2=${ActivityPubElement.first(this.as2, 'object')}></ap-object>`
        : html`<p>Error: unknown object type</p>`
        }
        </div>
      `;
    }
  }
}

customElements.define('ap-create-activity', ActivityPubCreateActivity);
