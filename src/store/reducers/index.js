import { createStore, combineReducers, applyMiddleware } from 'redux'
import ReduxThunk from 'redux-thunk'
import { composeWithDevTools } from 'redux-devtools-extension'
import homeReducer from './homeReducer'
import userReducer from './userReducer'
const rootReducer = combineReducers({
    homeState: homeReducer,
    userState: userReducer
})

export const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(ReduxThunk)))