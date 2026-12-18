// Contact details carried from the homepage inquiry form (or the generator's first screen)
// into the Build Your Bar quote generator, so visitors never type them twice and Fern
// already has the lead if they stop partway through the generator.

export type Lead = {
  name: string;
  email: string;
  phone?: string;
  eventDate?: string; // yyyy-MM-dd
  eventType?: string; // homepage wording
  guests?: string;
  source: "inquiry-form" | "generator";
};

const KEY = "sc-lead";

export const saveLead = (lead: Lead) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(lead));
  } catch {
    /* storage unavailable (private mode): the generator just asks again */
  }
};

export const loadLead = (): Lead | null => {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const lead = JSON.parse(raw) as Lead;
    return lead && typeof lead.name === "string" && typeof lead.email === "string" ? lead : null;
  } catch {
    return null;
  }
};

/** Homepage form event types -> the generator's "What are you celebrating?" options. */
const EVENT_MAP: Record<string, string> = {
  Wedding: "Wedding or Engagement",
  "Birthday Celebration": "Birthday or Private Celebration",
  "Family Celebration": "Birthday or Private Celebration",
  "Brand Activation": "Brand Activation or Launch",
  Corporate: "Corporate Event",
  Other: "Other",
};

export const mapEventType = (homepageType?: string) => (homepageType ? EVENT_MAP[homepageType] ?? "" : "");

export const isIsoDate = (v?: string) => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);
