import React, {useEffect} from 'react'
import { useSelector } from 'react-redux'
import { selectAlerts } from '../../reducers/alertReducer'
import { useSnackbar } from 'notistack';

const Alert = () => {
    const alerts = useSelector(selectAlerts)

    const [displayedAlerts, setDisplayedAlerts] = React.useState([])

    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        alerts.forEach((alert) => {
            if(!displayedAlerts.includes(alert.id)) {
                enqueueSnackbar(alert.msg, {variant: alert.type, autoHideDuration: alert.timeout, anchorOrigin: {vertical: alert.position.split("-")[0], horizontal: alert.position.split("-")[1]}});
                setDisplayedAlerts([...displayedAlerts, alert.id])
            }
        })

        if(alerts.length > 1000) setDisplayedAlerts([]);
    }, [alerts, enqueueSnackbar, displayedAlerts]);
}


export default Alert