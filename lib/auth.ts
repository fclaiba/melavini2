export const AUTH_COOKIE_NAME = "melavini-dashboard-auth"
export const AUTH_COOKIE_VALUE = "authenticated"

export const DASHBOARD_EMAIL = "admin@email.com"
export const DASHBOARD_PASSWORD = "123456"

export function isDashboardSession(value?: string | null) {
  return Boolean(value && value === AUTH_COOKIE_VALUE)
}


