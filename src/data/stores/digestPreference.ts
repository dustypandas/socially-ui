let isDigestEnabled = true;

export function getDigestPreference(): boolean {
  return isDigestEnabled;
}

export function setDigestPreference(nextIsEnabled: boolean) {
  isDigestEnabled = nextIsEnabled;
}
