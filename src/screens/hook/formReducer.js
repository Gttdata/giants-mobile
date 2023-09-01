export const FORM_INITIAL_STATE = {
    title: "", desc: "", price: 0

}

export const formReducer = (state, actions) => {
    switch (actions.type) {
        case "CHANGE_TEXT_INPUT":

            console.log('CHANGE_TEXT_INPUT state', state);
            console.log('CHANGE_TEXT_INPUTCHANGE_TEXT_INPUT', actions);
            return {
                ...state,
                [actions.payload.name] : actions.payload.value
            }
        case "FETCH_SUCCESS":
            return {
                loading: false, post: actions.payload, error: false
            }

        default:
            return state; 
    }


}