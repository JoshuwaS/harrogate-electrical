export const PROPERTY_TYPES = [
  "Flat / Apartment",
  "Terraced",
  "Semi-Detached",
  "Detached",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const LOCAL_POSTCODE_PREFIXES = ["HG", "YO", "LS21", "LS22", "LS29"] as const;

export function isValidPropertyType(value: unknown): value is PropertyType {
  return typeof value === "string" && (PROPERTY_TYPES as readonly string[]).includes(value);
}

export function calculateEicrQuote(bedrooms: number, consumerUnits: number) {
  const safeBedrooms = Math.min(7, Math.max(1, Math.round(bedrooms)));
  const safeConsumerUnits = Math.min(4, Math.max(1, Math.round(consumerUnits)));

  const price = 145 + (safeBedrooms - 1) * 50 + (safeConsumerUnits - 1) * 50;
  const requiresVisit = safeBedrooms >= 7 || safeConsumerUnits >= 4 || price > 395;

  const bedLabel =
    safeBedrooms >= 7
      ? "7+ bedrooms"
      : `${safeBedrooms} bedroom${safeBedrooms > 1 ? "s" : ""}`;
  const cuLabel =
    safeConsumerUnits >= 4
      ? "4+ consumer units"
      : `${safeConsumerUnits} consumer unit${safeConsumerUnits > 1 ? "s" : ""}`;

  return {
    bedrooms: safeBedrooms,
    consumerUnits: safeConsumerUnits,
    price,
    requiresVisit,
    bedLabel,
    cuLabel,
  };
}

export function generateQuoteRef(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(10 + Math.random() * 89);
  return `EICR-${yy}${mm}${dd}-${rand}`;
}
