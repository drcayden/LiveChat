import { useSnackbar } from "notistack";
import {
    SET_ALERT,
    REMOVE_ALERT
} from "./types";
import { nanoid } from "nanoid";

export const setAlert = (msg, timeout, position, type) => async (dispatch) => {
    const id = nanoid();

	dispatch({
		type: SET_ALERT,
        payload: {msg, timeout, id, position, type}
	});
    
    setTimeout(() => {
        dispatch(removeAlert(id));
    }, timeout);
};

export const removeAlert = (alertId) => async (dispatch) => {
	dispatch({
		type: REMOVE_ALERT,
        payload: alertId
	});
};