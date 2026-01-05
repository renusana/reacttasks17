// Counter components page

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../actions/counterActions";

export default function Counter() {
    const count = useSelector(state => state.counter.count);
    const dispatch = useDispatch();

    return (
        <>
            <h2>Count: {count}</h2>
            <button onClick={() => dispatch(increment())} style={{ backgroundColor: "gray", color: "white" }}>+</button>{" "}
            <button onClick={() => dispatch(decrement())} style={{ backgroundColor: "gray", color: "white" }}>-</button>{" "}
        </>
    );
}
