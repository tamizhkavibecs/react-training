import { BUY_BOOK } from "../actions/actionTypes"
import { BUY_PEN } from "../actions/actionTypes"

const initialState = {
    numOfBooks: 100,
    numOfPens: 100
}
const bookReducer = (state = initialState, action) => {
    switch (action.type) {
        case BUY_BOOK:
            return {
                ...state, numOfBooks: state.numOfBooks - 1
            }
        case BUY_PEN:
            return {
                ...state, numOfPens: state.numOfPens - 1
            }
        default:
            return state
    }

}

export default bookReducer;