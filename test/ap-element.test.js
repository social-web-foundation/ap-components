import { expect } from 'chai';
import as from 'activitystrea.ms';
import '../lib/ap-note.js';
import { mockData, setupMockServer } from './mock-server.js'

setupMockServer()

describe('ActivityPubElement as2 handling', () => {

  it('renders when an as2 model is provided directly', async () => {
    const el = document.createElement('ap-note');
    el.as2 = await as.import(mockData.get('https://example.com/note/1'));
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.textContent).to.include('Hello world!');
    el.remove();
  });

  it('renders when json is a JSON string', async () => {
    const el = document.createElement('ap-note');
    el.json = JSON.stringify(mockData.get('https://example.com/note/1'));
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.as2).to.exist;
    expect(el.shadowRoot.textContent).to.include('Hello world!');
    el.remove();
  });

  it('parses json into an as2 model with expanded types', async () => {
    const el = document.createElement('ap-note');
    el.json = mockData.get('https://example.com/note/1');
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.as2.type).to.equal(
      'https://www.w3.org/ns/activitystreams#Note');
    expect(el.typeName).to.equal('Note');
    el.remove();
  });

  it('reads language maps through the model', async () => {
    const el = document.createElement('ap-note');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Note',
      contentMap: { en: 'Hello in English', fr: 'Bonjour en français' },
      attributedTo: {
        type: 'Person',
        id: 'https://example.com/user/1',
        name: 'Sample Q. Person'
      }
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.textContent).to.include('Hello');
    el.remove();
  });
});
