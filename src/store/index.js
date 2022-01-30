import { createStore, combineReducers, applyMiddleware } from 'redux'
import ReduxThunk from 'redux-thunk'
import { composeWithDevTools } from 'redux-devtools-extension'
import appReducer from './app/app-reducers'
import userReducer from './user/user-reducers'
import productReducer from './products/product-reducers'
const rootReducer = combineReducers({
    appState: appReducer,
    userState: userReducer,
    productState: productReducer
})

export const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(ReduxThunk)))