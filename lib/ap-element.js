import { LitElement, css } from 'lit';

const AS2_NS = 'https://www.w3.org/ns/activitystreams#';
const AS2_PREFIX = 'as:';

function asMatch(obj, type) {
  return obj.type === type ||
    obj.type === `${AS2_PREFIX}${type}` ||
    obj.type === `${AS2_NS}${type}`;
}

export class ActivityPubElement extends LitElement {

  static styles = css`
    :host {
      /* Design tokens (--ap-*) are set from outside the shadow DOM,
         e.g. by themes/default.css or a downstream theme. The private
         --_ap-* properties below supply neutral, host-following
         fallbacks when no theme sets a token. Defining the public
         tokens here instead would shadow inherited theme values. */
      --_ap-font-family: var(--ap-font-family, inherit);
      --_ap-font-size: var(--ap-font-size, 1rem);
      --_ap-line-height: var(--ap-line-height, 1.5);
      --_ap-color-text: var(--ap-color-text, inherit);
      --_ap-color-muted: var(--ap-color-muted, color-mix(in srgb, currentColor 60%, transparent));
      --_ap-color-surface: var(--ap-color-surface, transparent);
      --_ap-color-border: var(--ap-color-border, color-mix(in srgb, currentColor 18%, transparent));
      --_ap-color-accent: var(--ap-color-accent, LinkText);
      --_ap-color-skeleton: var(--ap-color-skeleton, color-mix(in srgb, currentColor 12%, transparent));
      --_ap-radius: var(--ap-radius, 8px);
      --_ap-spacing: var(--ap-spacing, 8px);
      --_ap-avatar-size: var(--ap-avatar-size, 48px);
      --_ap-min-width: var(--ap-min-width, 48px);
      --_ap-min-height: var(--ap-min-height, 48px);
      font-family: var(--_ap-font-family);
      font-size: var(--_ap-font-size);
      line-height: var(--_ap-line-height);
      color: var(--_ap-color-text);
    }
    a { color: var(--_ap-color-accent); }
    .skeleton {
      min-width: var(--_ap-min-width);
      min-height: var(--_ap-min-height);
      border-radius: var(--_ap-radius);
      background-color: var(--_ap-color-skeleton);
    }
    .error { color: var(--_ap-color-muted); }
  `;

  // Override fetchFunction to use a different fetch implementation
  // For example, to use a custom fetch function that adds authentication headers

  static fetchFunction = (url, options) => fetch(url, options);
  static MEDIA_TYPES = [
    'application/activity+json',
    'application/ld+json',
    'application/json'
  ];

  static get properties() {
    return {
      objectId: { type: String, attribute: 'object-id' },
      json: { type: Object, default: null },
      _error: { type: String, state: true },
    };
  }

  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.json) {
      if (this.objectId) {
        this.fetchJson();
      } else {
        this._error = 'No object ID or JSON provided';
      }
    } else if (!this.objectId) {
      this.objectId = this.json.id;
    }
  }

  async fetchJson() {
    try {
      const fn = this.constructor.fetchFunction;
      const headers = { Accept: this.constructor.MEDIA_TYPES.join(', ') };
      const response = await fn(this.objectId, { headers });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      this.json = json;
    } catch (error) {
      this._error = error.message;
    }
  }

  getId (ref) {
    if (!ref) {
      return null
    } else if (typeof ref === 'string') {
      return ref
    } else if (typeof ref === 'object' && Array.isArray(ref)) {
      return (ref.length > 0) ? this.getId(ref[0]) : null
    } else if (typeof ref === 'object') {
      return ref.id
    }
  }

  getWebPage (ref) {
    if (!ref) {
      return null
    } else if (typeof ref === 'string') {
      return ref
    } else if (Array.isArray(ref)) {
      const webPages = ref.filter(link =>
        typeof link === 'string' || (typeof link == 'object' && (!ref.mediaType || ref.mediaType === 'text/html'))
      )
      return (webPages.length > 0) ? this.getWebPage(webPages[0]) : null
    } else if (typeof ref === 'object'
        && (!ref.mediaType || ref.mediaType === 'text/html')) {
      return ref.href
    } else {
      return null
    }
  }

  getIcon(json) {
    if (!json) {
      return null;
    };
    if (json.icon) {
      if (typeof json.icon === 'string') {
        return json.icon;
      } else {
        let iconObj;
        if (Array.isArray(json.icon)) {
          // TODO: pick best fit
          iconObj = json.icon[0];
        } else if (typeof json.icon === 'object') {
          iconObj = json.icon;
        }
        if (iconObj) {
          if (asMatch(iconObj, 'Image')) {
            return iconObj.url ?? iconObj.href;
          } else if (asMatch(iconObj, 'Link')) {
            return iconObj.href;
          }
        }
      }
    }
  }

  get icon() {
    return this.getIcon(this.json);
  }

  get name() {
    return this.json?.name;
  }

  get summary() {
    return this.json?.summary;
  }

  get content() {
    return this.json?.content;
  }

  get url() {
    return this.getWebPage(this.json?.url);
  }

  get published() {
    return this.json?.published;
  }
}
