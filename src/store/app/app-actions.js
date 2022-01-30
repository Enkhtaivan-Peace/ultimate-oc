import { OPEN_MODAL, CLOSE_MODAL, MODAL_ERROR } from '../constants'
export const openModalSuccess = (data) => ({
    type: OPEN_MODAL,
    payload: data,
});
export const closeModalSuccess = () => ({
    type: CLOSE_MODAL,
})