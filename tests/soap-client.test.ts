import { afterEach, describe, expect, it, vi } from 'vitest';
import { soapCall } from '../src/soap-client.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('soapCall', () => {
  it('sends an empty SOAPAction header when soapAction is an empty string', async () => {
    const fetchMock = vi.fn(async () => {
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
  <soapenv:Body>
    <ok />
  </soapenv:Body>
</soapenv:Envelope>`,
        { status: 200 }
      );
    });

    globalThis.fetch = fetchMock as typeof fetch;

    await soapCall('https://example.test/soap', '<test />', {
      soapAction: '',
      retries: 0
    });

    const [, init] = fetchMock.mock.calls[0] as [RequestInfo | URL, RequestInit];
    expect(new Headers(init.headers).get('SOAPAction')).toBe('""');
  });
});
