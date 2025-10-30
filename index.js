
const { createStore, combineReducers } = require("redux")

const BUY_BOOK = 'BUY_BOOK'
const BUY_PEN = 'BUY_PEN'
const initialState = {
    initial: 100
}
const buyBook = () => {
    return {
        type: BUY_BOOK
    }
}
const buyPen = () => {
    return {
        type: BUY_PEN
    }
}

const bookReducer = (state = initialState, action,) => {
    switch (action.type) {
        case BUY_BOOK:
            return {
                initial: state.initial - 1
            }
        default:
            return state
    }
}
const penReducer = (state = initialState, action) => {
    switch (action.type) {
        case BUY_PEN:
            return {
                initial: state.initial - 1
            }
        default:
            return state
    }
}
// const store = createStore(reducer)
const rootReducer = combineReducers({ bookReducer, penReducer })
const store = createStore(rootReducer)

store.subscribe(() => {
    console.log(store.getState())
})

store.dispatch(buyBook())
store.dispatch(buyBook())
store.dispatch(buyPen())
store.dispatch(buyPen())