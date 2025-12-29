import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Alert,
} from '@mui/material';

interface ConfirmationDialogProps {
    open: boolean;
    title: string;
    message: string;
    warningMessage?: string;
    confirmText?: string;
    cancelText?: string;
    confirmColor?: 'primary' | 'error' | 'warning';
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmationDialog({
                                       open,
                                       title,
                                       message,
                                       warningMessage,
                                       confirmText = 'Confirm',
                                       cancelText = 'Cancel',
                                       confirmColor = 'primary',
                                       onConfirm,
                                       onCancel,
                                   }: ConfirmationDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onCancel}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                {title}
            </DialogTitle>
            <DialogContent>
                <Typography variant="body1" sx={{ mb: 2 }}>
                    {message}
                </Typography>
                {warningMessage && (
                    <Alert severity="warning" sx={{ mt: 2 }}>
                        {warningMessage}
                    </Alert>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onCancel} variant="outlined">
                    {cancelText}
                </Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color={confirmColor}
                    autoFocus
                >
                    {confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}