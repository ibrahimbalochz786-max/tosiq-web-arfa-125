const BASE_URL = "http://localhost:3000/api/v1"

export const REGISTER_API   = BASE_URL + "/auth/register"
export const LOGIN_API      = BASE_URL + "/auth/login"
export const FORGOT_API     = BASE_URL + "/auth/forgot-password"
export const RESET_API      = BASE_URL + "/auth/reset-password"

// customer routes
export const CUSTOMERS_API          = BASE_URL + '/customers'
export const ADD_CUSTOMER_API       = BASE_URL + '/customers/add'
export const DEL_CUSTOMER_API       = BASE_URL + '/customers/delete'
export const EDIT_CUSTOMER_API      = BASE_URL + '/customers/edit'
export const UPDATE_CUSTOMER_API    = BASE_URL + '/customers/update'

// project routes
export const CUSTOMER_NAMES_API     = BASE_URL + '/projects/customer-names'
export const PROJECTS_API           = BASE_URL + '/projects'
export const ADD_PROJECT_API        = BASE_URL + '/projects/add'
export const DEL_PROJECT_API        = BASE_URL + '/projects/delete'
export const EDIT_PROJECT_API       = BASE_URL + '/projects/edit'
export const UPDATE_PROJECT_API     = BASE_URL + '/projects/update'

// task routes
export const PROJECT_NAMES_API      = BASE_URL + '/tasks/project-names'
export const ASSIGNEES_API          = BASE_URL + '/tasks/assignees'
export const TASKS_API              = BASE_URL + '/tasks'
export const ADD_TASK_API           = BASE_URL + '/tasks/add'
export const DEL_TASK_API           = BASE_URL + '/tasks/delete'
export const EDIT_TASK_API          = BASE_URL + '/tasks/edit'
export const UPDATE_TASK_API        = BASE_URL + '/tasks/update'