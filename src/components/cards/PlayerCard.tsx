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
                background: 'linear-gradient(135deg, #14141f 0%, #1a1a2e 100%)',
                border: '2px solid rgba(0, 217, 255, 0.4)',
                marginTop: 2,
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                    transform: "scale(1.03)",
                    border: '2px solid #00d9ff',
                    boxShadow: "0 0 20px rgba(0, 217, 255, 0.4), 0 4px 20px rgba(0, 0, 0, 0.6)",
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
