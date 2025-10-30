import { createStore, combineReducers } from "redux";
import bookReducer from "./reducers/bookReducer";



// const rootReducer = combineReducers({ bookReducer,  })
const store = createStore(bookReducer)

export default store