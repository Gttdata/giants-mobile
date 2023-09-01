export const INITIAL_STATE = {
    loading: false,
    post: {},
    error: false,
}

export const tryReducer = (state, actions) => {
    switch (actions.type) {
        case "FETCH_START":
            return {
                loading: true, post: {}, error: false
            }
        case "FETCH_SUCCESS": 
            return {
                loading: false, post: actions.payload, error: false
            }
        case "FETCH_ERROR":
            return {
                loading: false, post: {}, error: true
            }
        default:
            return state;
    }


}