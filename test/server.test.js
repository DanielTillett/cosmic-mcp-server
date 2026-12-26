import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({ name: 'test', version: '1' });
before(async () => {
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: ['--import', './fixtures/api.js', 'build/index.js'],
  }));
  const { tools } = await client.listTools();
  assert.ok(tools.some(tool => tool.name === 'cosmic_data'));
});
after(() => client.close());

async function call(method, args) {
  const result = await client.callTool({ name: 'cosmic_data', arguments: { method, ...args } });
  const text = result.content[0].text;
  if (result.isError) throw new Error(text);
  return JSON.parse(text);
}

test('requires an exact identifier and consistent result arrays', async () => {
  assert.equal((await call('get_mutation', { mutation_id: 'COSM123' })).mutation_id, 'COSM123');
  await assert.rejects(call('get_mutation', { mutation_id: 'COSM12' }), /not found/);
  await assert.rejects(call('search_free_text', { query: 'bad' }), /Invalid COSMIC/);
});

test('downloads require explicitly configured credentials', async () => {
  await assert.rejects(call('get_file_download_url', { filepath: 'example.tsv' }), /not configured/);
  await assert.rejects(call('search_free_text', { query: 'text', limit: 501 }), /limit/);
});

test('uses the exact match for both display and additional fields', async () => {
  const row = await call('get_mutation', { mutation_id: 'COSM476' });
  assert.equal(row.accession, 'match');
});

test('rejects an incomplete first page', async () => {
  await assert.rejects(call('search_by_gene', { gene: 'INCOMPLETE' }), /Invalid COSMIC/i);
});
