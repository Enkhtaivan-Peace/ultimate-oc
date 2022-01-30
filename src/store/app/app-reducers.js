import { OPEN_MODAL, CLOSE_MODAL } from '../constants'
const initialState = {
    openModal: false,
    textModal: 'модалийн текстийг дамжуулна уу'
}

export default (state = initialState, action) => {
    switch (action.type) {
        case OPEN_MODAL: {
            return {
                ...state,
                openModal: true,
                textModal: action.payload
            }
        }
        case CLOSE_MODAL: {
            return {
                ...state,
                openModal: false
            }
        }
        default:
            return state
    }
}