import { expect } from 'chai';
// Direct imports, deliberately not through index.js: these used to
// fail with circular-import initialization errors.
import '../lib/ap-question.js';
import '../lib/ap-relationship.js';
import '../lib/ap-mention.js';
import { setupMockServer } from './mock-server.js'

setupMockServer()

describe('standalone element imports', () => {
  it('ap-question loads directly', async () => {
    const el = document.createElement('ap-question');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Question',
      name: 'Best?',
      oneOf: [{ type: 'Note', name: 'Option A' }]
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.textContent).to.include('Option A');
    el.remove();
  });

  it('ap-relationship loads directly', async () => {
    const el = document.createElement('ap-relationship');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Relationship',
      subject: { type: 'Person', name: 'Evan' },
      relationship: { type: 'Object', name: 'follows' },
      object: { type: 'Person', name: 'Maj' }
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.textContent).to.include('follows');
    el.remove();
  });

  it('ap-mention links via href', async () => {
    const el = document.createElement('ap-mention');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Mention',
      name: '@evan@example.social',
      href: 'https://example.social/@evan'
    };
    document.body.appendChild(el);
    await el.updateComplete;
    const link = el.shadowRoot.querySelector('a.mention');
    expect(link).to.exist;
    expect(link.href).to.equal('https://example.social/@evan');
    el.remove();
  });
});
