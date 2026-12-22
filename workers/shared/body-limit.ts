/**
 * Request body limits (issue #17).
 *
 * Limits are enforced before JSON or multipart parsing. Content-Length is
 * checked first; streamed bodies without a trustworthy length are read through
 * a capped reader so chunked uploads cannot bypass the limit.
 */

export interface LimitedJson {
  data: Record<string, unknown> | null;
  tooLarge: boolean;
}

export function contentLengthOf(request: Request): number | null {
  const header = request.headers.get('content-length');
  if (!header) return null;
  const value = Number.parseInt(header, 10);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function exceedsContentLength(request: Request, maxBytes: number): boolean {
  const length = contentLengthOf(request);
  return length !== null && length > maxBytes;
}

export async function readBytesLimited(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (exceedsContentLength(request, maxBytes)) return null;
  const body = request.body;
  if (!body) return new Uint8Array(0);

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

export async function readJsonLimited(request: Request, maxBytes: number): Promise<LimitedJson> {
  const bytes = await readBytesLimited(request, maxBytes);
  if (bytes === null) return { data: null, tooLarge: true };
  if (bytes.byteLength === 0) return { data: {}, tooLarge: false };
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return { data: parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {}, tooLarge: false };
  } catch {
    return { data: {}, tooLarge: false };
  }
}
