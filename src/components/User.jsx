// Task 11: dispatch action with payload

import { useDispatch } from "react-redux";
import { addUser } from "../actions/userActions";

export default function User() {
    const dispatch = useDispatch();

    return (
        <button
            onClick={() =>
                dispatch(addUser({ id: 1, name: "Renuka" }))
            } style={{ backgroundColor: "green", color: "white" }}
        >
            Add User
        </button>
    );
}
