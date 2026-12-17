import { LAUNCH_DATE_ISO } from "@/config/site";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Server-side check for the event date sent by the booking and quote forms.
 * The date inputs already set min={LAUNCH_DATE_ISO}, but that only stops the
 * browser picker: a typed or scripted request can send any date, so the API
 * routes check it again. Returns an error message, or null when the date is OK.
 */
export function eventDateError(value: string): string | null {
  if (!ISO_DATE.test(value) || Number.isNaN(Date.parse(value))) {
    return "Please choose a valid event date.";
  }
  // ISO dates compare correctly as strings.
  if (value < LAUNCH_DATE_ISO) {
    return "We take bookings for events from 1 March 2027 onwards. Please choose a date from then.";
  }
  return null;
}
