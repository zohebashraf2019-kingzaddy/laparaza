/** Validation shared by the browser form and the server, so both always agree. */
export type Kind = "contact" | "catering";
export type FieldError = "required" | "email" | "phone" | "date" | "number" | "tooLong";
type Rule = { required?: boolean; type?: "email" | "phone" | "date" | "number"; max?: number };

export const rules: Record<Kind, Record<string, Rule>> = {
  contact: {
    name: { required: true, max: 120 },
    email: { required: true, type: "email", max: 200 },
    phone: { type: "phone", max: 40 },
    message: { required: true, max: 3000 },
  },
  catering: {
    name: { required: true, max: 120 },
    email: { required: true, type: "email", max: 200 },
    phone: { required: true, type: "phone", max: 40 },
    eventType: { required: true, max: 120 },
    eventDate: { required: true, type: "date" },
    guests: { required: true, type: "number", max: 6 },
    location: { required: true, max: 200 },
    service: { required: true, max: 40 },
    budget: { max: 80 },
    dietary: { max: 1000 },
    details: { max: 3000 },
    contactBy: { required: true, max: 40 },
  },
};

export function validate(kind: Kind, data: Record<string, string>) {
  const errors: Record<string, FieldError> = {};
  for (const [key, r] of Object.entries(rules[kind])) {
    const v = (data[key] ?? "").trim();
    if (!v) { if (r.required) errors[key] = "required"; continue; }
    if (r.max && v.length > r.max) errors[key] = "tooLong";
    else if (r.type === "email" && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(v)) errors[key] = "email";
    else if (r.type === "phone" && v.replace(/\D/g, "").length < 10) errors[key] = "phone";
    else if (r.type === "number" && !(Number.isInteger(+v) && +v >= 1)) errors[key] = "number";
    else if (r.type === "date") {
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v)) || v < today) errors[key] = "date";
    }
  }
  return errors;
}
