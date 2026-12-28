import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export type QueryContactPayload = Record<string, string>;

export type QueryContactResponse = FetchClientBaseResponse;

export const queryContact = (payload: QueryContactPayload): Promise<QueryContactResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/mail/contact-me`);

  return fetchClientExecute<QueryContactResponse>(
    endpointUrl,
    fetchClientConfig({
      method: 'POST',
      body: payload,
    }),
  );
};
