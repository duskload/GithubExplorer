import axios from 'axios';

type ErrorOptions = {
  timeoutMessage: string;
  fallbackMessage: string;
  statusMessages?: Record<number, string>;
};

export function getApiErrorMessage(
  error: unknown,
  { timeoutMessage, fallbackMessage, statusMessages }: ErrorOptions,
): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return timeoutMessage;
    }
    if (!error.response) {
      return 'Could not connect to GitHub. Check your connection and try again.';
    }

    const { status } = error.response;

    if (status === 403 || status === 429) {
      return 'GitHub is limiting requests right now. Please try again later.';
    }

    if (statusMessages?.[status]) {
      return statusMessages[status];
    }
  }

  return fallbackMessage;
}
