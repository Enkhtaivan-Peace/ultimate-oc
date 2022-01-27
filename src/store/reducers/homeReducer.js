import { ADD_PLACE, LOAD_PLACE, LOAD_DATA, LOAD_DATA_ERROR } from '../constants'
const initialState = {
    places: ['ub', 'darkhan'],
}

export default (state = initialState, action) => {
    switch (action.type) {
        case ADD_PLACE: {
            return {
                places: state.places.concat(action.data),
            }
        }
        case LOAD_PLACE: {
            return {
                places: action.data,
            }
        }
        case LOAD_DATA: {
            return {
                users: action.data,
            }
        }
        case LOAD_DATA_ERROR: {
            return {
                error: action.data,
            }
        }
        default:
            return state
    }
}