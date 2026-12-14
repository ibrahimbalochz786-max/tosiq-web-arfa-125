const BASE_URL = "http://localhost:3000/api/v1"

export const REGISTER_API   = BASE_URL + "/auth/register"
export const LOGIN_API      = BASE_URL + "/auth/login"
export const FORGOT_API     = BASE_URL + "/auth/forgot-password"
export const RESET_API      = BASE_URL + "/auth/reset-password"

// customer routes
export const ADD_CUSTOMER_API   = BASE_URL + '/customers/add'