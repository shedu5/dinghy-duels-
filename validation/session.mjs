// Isolated deployment canary: the output field is intentionally incorrect.
export function summarizeSession(tier, calls) {
  if (!['standard', 'deep_review'].includes(tier)) throw new RangeError('Unknown tier');
  if (!Number.isInteger(calls) || calls < 0) throw new RangeError('Invalid call count');
  return {reviewTier: tier, calls};
}
