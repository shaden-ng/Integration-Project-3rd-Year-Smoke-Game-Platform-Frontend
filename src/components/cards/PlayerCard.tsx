import {Box, Typography, Card, Avatar} from "@mui/material";
import type { User } from "../../model/User.ts";
import type { MouseEvent } from "react";

interface PlayerProps {
    player: User;
    onClick: (event: MouseEvent<HTMLDivElement>) => void;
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
                clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
                background: 'rgba(20, 31, 46, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 217, 255, 0.3)',
                cursor: "pointer",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                    transform: "translateY(-6px) scale(1.02)",
                    border: '1px solid rgba(0, 217, 255, 0.6)',
                    boxShadow: "0 12px 40px rgba(0, 217, 255, 0.4)",
                },
                "&:active": {
                    transform: "translateY(-2px) scale(0.98)",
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
                        boxShadow: "0 0 15px rgba(0, 217, 255, 0.3)",
                        border: '2px solid #00d9ff',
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
