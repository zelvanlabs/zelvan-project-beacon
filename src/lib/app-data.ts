export type ServiceRow = {
  id: string; slug: string; name: string; tagline: string; description: string;
  category: "chatbot" | "website" | "webapp" | "other";
  billing: "quote" | "one_time" | "monthly" | "yearly"; price_label: string | null;
  features: string[]; active: boolean; sort_order: number;
};
export type OrderStatus = "requested" | "invoiced" | "active" | "completed" | "cancelled";
export type OrderRow = {
  id: string; created_at: string; user_id: string; service_id: string; status: OrderStatus;
  customer_email: string | null; customer_name: string | null; notes: string; admin_notes: string | null;
  starts_on: string | null; renews_on: string | null; services?: { name: string; tagline: string } | null;
};
export const orderStatusLabel: Record<OrderStatus, string> = {
  requested: "Requested", invoiced: "Invoice sent", active: "Active", completed: "Completed", cancelled: "Cancelled",
};
export const orderStatusHelp: Record<OrderStatus, string> = {
  requested: "We have your request and will reply with scope and a written quote.",
  invoiced: "We have sent you an invoice. Pay by bank transfer and reply to the email so we can start.",
  active: "This service is live for you.",
  completed: "This work is finished.",
  cancelled: "This request was cancelled.",
};
export const billingLabel = (b: ServiceRow["billing"], price: string | null) =>
  price || (b === "quote" ? "Custom quote" : b === "monthly" ? "Monthly" : b === "yearly" ? "Yearly" : "One-time");
