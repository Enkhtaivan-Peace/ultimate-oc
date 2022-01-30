import * as React from 'react';
import Button from '@mui/material/Button';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import { BootstrapDialog, BootstrapDialogTitle } from './BootstrapDialog'
import { useDispatch, useSelector } from 'react-redux';
import { closeModalSuccess } from '../../../store/app/app-actions';
import { logoutUser } from '../../../store/user/user-thunk';
export default function CustomizedDialogs() {
    const dispatch = useDispatch()
    const appState = useSelector(state => state.appState)
    const { textModal, openModal } = appState
    //console.log(`appstate`, appState)
    const handleClose = () => {
        dispatch(closeModalSuccess())
    };
    const handleLogout = () => {
        dispatch(logoutUser())
        handleClose()
    }
    return (
        <div>
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={openModal}
            >
                <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
                    {textModal.title}
                </BootstrapDialogTitle>
                <DialogContent dividers>
                    <Typography gutterBottom>
                        {textModal.body}
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button autoFocus onClick={handleLogout}>
                        Тийм
                    </Button>
                    <Button onClick={handleClose}>
                        Үгүй
                    </Button>
                </DialogActions>
            </BootstrapDialog>
        </div>
    );
}