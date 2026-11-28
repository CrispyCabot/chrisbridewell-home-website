const env = import.meta.env;

export const adminConfig = {
  userPoolId: env.VITE_USER_POOL_ID ?? '',
  userPoolClientId: env.VITE_USER_POOL_CLIENT_ID ?? '',
  costApiUrl: env.VITE_COST_API_URL ?? '',
};

export const ADMIN_GROUP = 'admin';
