import { getApiErrorMessage } from '../../../shared/utils/getApiErrorMessage.ts';

export function getSearchResultsErrorMessage(error: unknown): string {
  return getApiErrorMessage(error, {
    timeoutMessage:
      'The search timed out. Check your connection and try again.',
    fallbackMessage: 'Could not load repositories. Please try again.',
  });
}
