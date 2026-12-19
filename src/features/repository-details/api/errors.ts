import { getApiErrorMessage } from '../../../shared/utils/getApiErrorMessage.ts';

export function getRepositoryDetailsErrorMessage(error: unknown): string {
  return getApiErrorMessage(error, {
    timeoutMessage:
      'The request timed out. Check your connection and try again.',
    fallbackMessage: 'Could not load this repository. Please try again.',
    statusMessages: {
      404: 'This repository could not be found.',
    },
  });
}
