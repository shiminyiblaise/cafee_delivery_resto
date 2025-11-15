// Application constants
export const APP_NAME = 'Figure EAT Out CAFÉ';
export const APP_VERSION = '1.0.0';

// Order statuses
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  READY: 'ready',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  COMPLETED: 'completed',
  CANCELED: 'canceled',
} as const;

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: 'Pending',
  [ORDER_STATUS.PROCESSING]: 'Processing',
  [ORDER_STATUS.READY]: 'Ready to Pick Up',
  [ORDER_STATUS.OUT_FOR_DELIVERY]: 'Out for Delivery',
  [ORDER_STATUS.COMPLETED]: 'Completed',
  [ORDER_STATUS.CANCELED]: 'Canceled',
};

// Payment methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  GCASH: 'gcash',
  PAYPAL: 'paypal',
  CARD: 'card',
} as const;

// Product categories
export const PRODUCT_CATEGORIES = {
  BREW: 'brew',
  ESPRESSO: 'espresso',
  SNACKS: 'snacks',
} as const;

export const CATEGORY_LABELS = {
  [PRODUCT_CATEGORIES.BREW]: 'Cold Coffee Brew',
  [PRODUCT_CATEGORIES.ESPRESSO]: 'Cold Coffee Espresso',
  [PRODUCT_CATEGORIES.SNACKS]: 'Snacks',
};

// Delivery methods
export const DELIVERY_METHODS = {
  PICKUP: 'pickup',
  DELIVERY: 'delivery',
} as const;

// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
} as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// Loyalty program
export const LOYALTY_PROGRAM = {
  POINTS_PER_PURCHASE: 1,
  FREE_ITEM_THRESHOLD: 9,
  PROMO_START: '2025-08-01',
  PROMO_END: '2025-12-25',
};
