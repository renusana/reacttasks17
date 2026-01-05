// Task 1: Intro to Actions and Reducers

// Actions:
// Actions are plain JavaScript objects that describe what happened in the app.
// { type: "INCREMENT" }
// Reducers:
// Reducers are pure functions that decide how the state should change based on the action.
// (state, action) => newState

// Task 2 & 4: Action Creation and multiple actions
// Task 5: action creators 
export const increment = () => {
    return { type: "INCREMENT" };
};

export const decrement = () => ({ type: "DECREMENT" });

export const reset = () => ({ type: "RESET" });
