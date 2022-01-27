import { USER_LOGIN, USER_LOGOUT, USER_ERROR } from '../constants'

export const loginUser = (payload) => {
    // action - аар обьект биш функц буцаавал thunk ашиглаж бга нь тэр юм
    //console.log(`payload:`, payload)
    return async (dispatch) => {
        try {
            dispatch({
                type: USER_LOGIN,
                payload,
            })
        } catch (e) {
            console.error(e)
            dispatch({
                type: USER_ERROR,
            })
        }
    }
}

export const logout = () => {

    return async (dispatch) => {
        try {
            dispatch({
                type: USER_LOGOUT,
            })
        } catch (e) {
            console.error(e)
            dispatch({
                type: USER_ERROR,
            })
        }
    }
}
