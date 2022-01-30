import * as React from 'react';
import Button from '@mui/material/Button';

export default function IconLabelButtons({ Icon, text, onClick }) {
    return (
        <Button variant="contained" endIcon={<Icon />} onClick={() => onClick()}>
            {text}
        </Button>
    );
}