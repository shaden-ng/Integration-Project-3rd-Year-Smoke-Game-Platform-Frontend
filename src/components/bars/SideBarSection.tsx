import { Box, Button, Typography, Tooltip } from "@mui/material";
import type { ReactElement } from "react";

interface SideBarSectionProps {
    sectionName: string;
    buttons: {
        label: string;
        onClick: () => void;
        active?: boolean;
        icon?: ReactElement;
    }[];
    collapsed?: boolean;
}

export function SideBarSection({ sectionName, buttons, collapsed = false }: SideBarSectionProps) {
    return (
        <Box>
            {!collapsed && (
                <Typography mb={2} variant={"h1"} fontSize={"0.90rem"} color="text.secondary">
                    {sectionName.toUpperCase()}
                </Typography>
            )}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 5 }}>
                {buttons.map(({ label, onClick, active, icon }, index) => {
                    const buttonContent = (
                        <Button
                            key={index}
                            variant="contained"
                            size="large"
                            onClick={onClick}
                            sx={{
                                paddingX: collapsed ? 1 : 6,
                                minWidth: collapsed ? 40 : 'auto',
                                whiteSpace: "nowrap",
                                justifyContent: collapsed ? 'center' : 'flex-start',
                                bgcolor: active ? "primary.main" : "rgba(255, 255, 255, 0.05)",
                                border: active ? '1px solid' : 'none',
                                borderColor: active ? 'primary.main' : 'transparent',
                                "&:hover": {
                                    bgcolor: "rgba(0, 217, 255, 0.15)",
                                    boxShadow: '0 0 10px rgba(0, 217, 255, 0.2)',
                                },
                            }}
                        >
                            {icon && (
                                <Box component="span" sx={{ display: 'flex', alignItems: 'center', mr: collapsed ? 0 : 1 }}>
                                    {icon}
                                </Box>
                            )}
                            {!collapsed && label}
                        </Button>
                    );

                    return collapsed ? (
                        <Tooltip key={index} title={label} placement="right" arrow>
                            {buttonContent}
                        </Tooltip>
                    ) : (
                        buttonContent
                    );
                })}
            </Box>
        </Box>
    );
}
