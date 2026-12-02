// Router state passed between the JSON input pages and the full view.

export type JsonSource = 'file' | 'string';

// State for the full view: which page the JSON came from.
export type FullViewState = { source: JsonSource };

// State for the paste-string page when it's opened again after a JSON error.
export type PutStringState = { json: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export const getJsonSource = (state: unknown): JsonSource =>
  isRecord(state) && state.source === 'string' ? 'string' : 'file';

export const getReturnedJson = (state: unknown): string | null =>
  isRecord(state) && typeof state.json === 'string' ? state.json : null;
