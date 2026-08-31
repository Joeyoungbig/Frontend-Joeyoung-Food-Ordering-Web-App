export const APP_NAME = "Joeyoung Foods & Bakery";

export const USER_ROLES = {
  SUPER_ADMIN: "super-admin",
  ADMIN: "admin",
  STAFF: "staff",
  CUSTOMER: "customer",
};

export const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "bank_transfer", label: "Bank Transfer" },
];

export const DELIVERY_FEE = 1500;
