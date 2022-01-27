import { getUsers, getCourses } from '../../helpers/requests'
import { ADD_PLACE, LOAD_DATA, LOAD_PLACE, LOAD_DATA_ERROR } from '../constants'
export const addPlace = (placeName) => {
    return {
        type: ADD_PLACE,
        data: placeName,
    }
}
export const loadData = () => {
    // action - аар обьект биш функц буцаавал thunk ашиглаж бга нь тэр юм
    return async (dispatch) => {
        try {
            const res = await getCourses()
            console.log(`fetchedData`, res)
            dispatch({
                type: LOAD_DATA,
                data: res.data,
            })
        } catch (e) {
            console.error(e)
            dispatch({
                type: LOAD_DATA_ERROR,
            })
        }
    }
}
export const loadPlaces = () => {
    return async (dispatch) => {
        try {
            dispatch({
                type: LOAD_PLACE,
                data: ['dwadw', 'dawfdafw'],
            })
        } catch (e) {
            dispatch({
                type: LOAD_DATA_ERROR,
                data: console.error(e),
            })
        }
    }
}