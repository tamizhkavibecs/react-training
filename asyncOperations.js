
const thunkMiddleware = require('redux-thunk').thunk
const axios = require('axios')
const { createStore } = require('redux')
const redux = require('redux')

const initialState = {
    loading: false,
    users: [],
    error: ''
}

const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST'
const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS'
const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE'

const fetchUsersRequest = () => {
    return {
        type: FETCH_USERS_REQUEST
    }
}
const fetchUsersSeccess = (users) => {
    return {
        type: FETCH_USERS_SUCCESS,
        data: users
    }
}
const fetchUsersFailure = (error) => {
    return {
        type: FETCH_USERS_FAILURE,
        data: error
    }
}
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_USERS_REQUEST:
            return { ...state, loading: true }
        case FETCH_USERS_SUCCESS:
            return { loading: false, users: action.data, error: '' }
        case FETCH_USERS_FAILURE:
            return { loading: false, users: [], error: action.data }
        default:
            return state;
    }
}
const fetchUsers = () => {
    return function (dispatch) {
        dispatch((fetchUsersRequest()))
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(res => {
                const users = res.data
                dispatch(fetchUsersSeccess(users))
            })
            .catch(error => {
                dispatch(fetchUsersFailure(error.message))
            })
    }
}

const store = createStore(reducer, redux.applyMiddleware(thunkMiddleware))

store.subscribe(() => {
    console.log(store.getState())
})
store.dispatch(fetchUsers())