import { loginSuccess, logoutSuccess } from './user-actions';
import { login, logout } from '../../db/auth';

export const loginUser = () => {
    return async function (dispatch) {
        const loggedUser = await login()
        console.log(`loggedUser`, loggedUser)
        dispatch(loginSuccess(loggedUser))
    };
};
export const logoutUser = () => {
    return async function (dispatch) {
        await logout()
        dispatch(logoutSuccess());
    };
}
