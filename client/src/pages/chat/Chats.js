import React from "react";

import { useDispatch } from "react-redux";
import { getUserInfo } from "../../actions/authActions";

const Chats = () => {
	const dispatch = useDispatch();
	return (
		<div>
			<button onClick={() => dispatch(getUserInfo())}>Click me to Auth!</button>
		</div>
	);
};

export default Chats;
