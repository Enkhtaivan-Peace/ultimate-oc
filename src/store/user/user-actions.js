import { USER_LOGIN, USER_LOGOUT } from '../constants'
export const loginSuccess = (data) => ({
    type: USER_LOGIN,
    payload: data,
});

export const logoutSuccess = () => ({
    type: USER_LOGOUT
})