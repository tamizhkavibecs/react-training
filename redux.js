const { createStore } = require("redux")


const BUY_LAPTOP = 'BUY_LAPTOP'
const BUY_MOBILE = 'BUY_MOBILE'
const initialState = {
    numOfLaptops: 100,
    numOfMobiles: 100
}
const buyLaptop = () => {
    return {
        type: BUY_LAPTOP
    }
}
const buyMobile = () => {
    return {
        type: BUY_MOBILE
    }
}
const electronicReducer = (state = initialState, action) => {
    switch (action.type) {
        case BUY_LAPTOP:
            return {
                ...state,
                numOfLaptops: state.numOfLaptops - 1
            }
        case BUY_MOBILE:
            return {
                ...state,
                numOfMobiles: state.numOfMobiles - 1
            }
        default:
            return state
    }
}
const store = createStore(electronicReducer)
store.subscribe(() => {
    console.log(store.getState())
})
store.dispatch(buyLaptop())
store.dispatch(buyLaptop())
store.dispatch(buyLaptop())
store.dispatch(buyMobile())
store.dispatch(buyMobile())
store.dispatch(buyMobile())