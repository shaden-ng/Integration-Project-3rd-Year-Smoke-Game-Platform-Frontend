import {Box, Typography, Card, Avatar} from "@mui/material";
import type { User } from "../../model/User.ts";
import type { MouseEvent } from "react";

interface PlayerProps {
    player: User;
    onClick: (event: MouseEvent<HTMLDivElement>) => void; // optional if you want
}

export function PlayerCard({ player, onClick}: PlayerProps) {
    return (
        <Card
            sx={{
                display: "flex",
                gap: 2,
                pr: 6,
                pl: 3,
                py: 1.5,
                backgroundColor: "background.default",
                border: (theme) => `${theme.palette.secondary.light} dashed 4px`,
                marginTop: 2,
                cursor: "pointer",
                "&:hover": {
                    transform: "scale(1.03)",
                    boxShadow: 6,
                    border: (theme) => `${theme.palette.secondary.light} dashed 4px`,
                },
            }}
            onClick={onClick}
        >
                <Avatar
                    src={player.profilePicture}
                    alt={"player.userName"}
                    sx={{
                        cursor: "pointer",
                        width: 50,
                        height: 50,
                        boxShadow: 3,
                        border: (theme) => `${theme.palette.secondary.light} solid 3px`,
                    }}
                />

            <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Typography
                    fontWeight="bold"
                    fontSize="2rem"
                    color="primary.main"
                    variant="button"
                >
                    {player.userName}
                </Typography>
            </Box>
        </Card>
    );
}
