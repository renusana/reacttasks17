// Task 6: Reducer implementation
// Task 7 & 8: initial state and switch statement in reducer

const initialState = {
    count: 0,
};

const counterReducer = (state = initialState, action) => {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count + 1 };

        case "DECREMENT":
            return { count: state.count - 1 };
        {/* Task 9: return unchanged state */}
        default:
            return state;
    }
};

export default counterReducer;
