import { styled } from "@mui/material";
import { Button } from "@mui/material";

export const DefaultButton = styled(Button)({
    padding: '0.75rem 3rem',
    fontSize: '1rem',
    fontWeight: 500,
    color: 'white',
    backgroundColor: '#115293',
    borderRadius: '8px',
    '&:hover': {
        backgroundColor: '#3181cd',
    },
});
