import { SIDEBAR_TOGGLE } from "./types";

export const toggleSidebar = () => async (dispatch) => {
	dispatch({
		type: SIDEBAR_TOGGLE,
	});
	console.log("toggleSidebar dispatched");
};
