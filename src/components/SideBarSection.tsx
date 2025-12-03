import {Box, Button, Typography} from "@mui/material";

interface sideBarSectionProps {
    sectionName: string;
    buttons: {label: string; onClick: () => void}[];
}

export function SideBarSection({sectionName, buttons}: sideBarSectionProps) {
    return (
        <Box>
            <Typography mb={2} variant={"h1"} fontSize={"0.90rem"}>{sectionName.toUpperCase()}</Typography>
            <Box sx={{display: "flex", flexDirection: "column", gap: 2, mb: 5}}>
                {buttons.map(({label, onClick}) => (
                    <Button
                        variant="contained"
                        size="large"
                        onClick={onClick}
                        sx={{
                            paddingX: 6,
                            whiteSpace: "nowrap",
                        }}
                    >
                        {label}
                    </Button>
                ))}
            </Box>
        </Box>
    )
}