export type ShippingMethod = "standard" | "express" | "economy";

export interface Address {
  recipient: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface ValidationError {
  field: keyof Address | "method";
  code: string;
}

type Country = "US" | "CA" | "DE" | "NL";

const POSTAL: Record<Country, RegExp> = {
  US: /^\d{5}(-\d{4})?$/,
  CA: /^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/,
  DE: /^\d{5}$/,
  NL: /^\d{4} ?[A-Za-z]{2}$/,
};

const AVAILABLE: Record<ShippingMethod, readonly Country[]> = {
  standard: ["US", "CA", "DE", "NL"],
  express: ["US", "CA"],
  economy: ["US"],
};

const PO_BOX = /^(po|p\.o\.|post office) box/i;

const isCountry = (c: string): c is Country => c === "US" || c === "CA" || c === "DE" || c === "NL";

export function validateAddress(address: Address, method: ShippingMethod): ValidationError[] {
  const errors: ValidationError[] = [];
  const add = (field: ValidationError["field"], code: string) => errors.push({ field, code });
  const v = (k: keyof Address) => address[k].trim();
  const country = v("country");
  const known = isCountry(country) ? country : null;

  const text = (k: keyof Address, max: number, required: boolean): boolean => {
    const s = v(k);
    if (s === "") {
      if (required) add(k, "REQUIRED");
      return false;
    }
    if (Array.from(s).length > max) {
      add(k, "TOO_LONG");
      return false;
    }
    return true;
  };

  text("recipient", 35, true);
  if (text("line1", 35, true) && method === "express" && PO_BOX.test(v("line1"))) add("line1", "PO_BOX");
  text("line2", 35, false);
  text("city", 30, true);

  if (known === "US" || known === "CA") {
    const region = v("region");
    if (region === "") add("region", "REQUIRED");
    else if (!/^[A-Z]{2}$/.test(region)) add("region", "INVALID_FORMAT");
  }

  const postal = v("postalCode");
  if (postal === "") add("postalCode", "REQUIRED");
  else if (known && !POSTAL[known].test(postal)) add("postalCode", "INVALID_FORMAT");

  if (country === "") add("country", "REQUIRED");
  else if (!known) add("country", "UNSUPPORTED_COUNTRY");

  const phone = v("phone");
  if (phone === "") {
    if (method === "express") add("phone", "REQUIRED");
  } else {
    const digits = phone.replace(/\D/g, "").length;
    if (!/^\+?[0-9 ()-]+$/.test(phone) || digits < 7 || digits > 15) add("phone", "INVALID_FORMAT");
  }

  if (known && !AVAILABLE[method].includes(known)) add("method", "METHOD_UNAVAILABLE");
  return errors;
}
