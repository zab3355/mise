/**
 * An error whose message is safe to show to end users. Any other error is
 * logged server-side and replaced with a generic message in API responses.
 */
export class UserFacingError extends Error {
  constructor(message: string, readonly status = 422) {
    super(message);
    this.name = "UserFacingError";
  }
}
