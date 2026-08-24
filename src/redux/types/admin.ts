/**
 * Shape returned by the admin users endpoint.
 *
 * The endpoint may include additional fields as the backend evolves, so the
 * known profile fields are optional and unknown response fields are preserved.
 */
export interface AdminUser {
  id?: string | number;
  name?: string;
  email?: string;
  role?: string;
  [key: string]: unknown;
}
