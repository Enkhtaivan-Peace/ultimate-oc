import { USER_LOGIN, USER_LOGOUT, USER_ERROR } from '../constants'
const initialState = {
    users: ['user 1', 'user 2'],
    user: null,
    isLoggedIn: false,
    error: null
}

export default (state = initialState, action) => {
    const { type, payload } = action
    //  console.log(`userReducer payload:`, action)
    switch (type) {
        case USER_LOGIN: {
            return {
                ...state,
                user: payload,
                isLoggedIn: true
            }
        }
        case USER_LOGOUT: {
            return {
                ...state,
                user: null,
                isLoggedIn: false
            }
        }
        case USER_ERROR: {
            return {
                user: null,
                error: 'хэрэглэгчтэй холбоотой алдаа гарлаа.'
            }
        }
        default:
            return state
    }
}