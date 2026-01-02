import { Box, Skeleton } from "@mui/material";
import { styles } from './gameDetailPageStyles';

export function GameDetailPageFallback() {
    return (
        <Box sx={styles.container}>
            <Box sx={styles.mainFlex}>
                <Box sx={{ flex: 1 }}>
                    <Box sx={styles.bannerBox}>
                        <Skeleton
                            variant="rectangular"
                            width="100%"
                            height="100%"
                            animation="wave"
                        />
                    </Box>

                    <Skeleton
                        variant="text"
                        width="60%"
                        height={50}
                        sx={{ mb: 1 }}
                    />

                    <Skeleton variant="text" width="100%" />
                    <Skeleton variant="text" width="90%" />
                    <Skeleton variant="text" width="95%" sx={{ mb: 2 }} />

                    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                        <Skeleton variant="rectangular" width={100} height={40} />
                        <Skeleton variant="rectangular" width={140} height={40} />
                        <Skeleton variant="rectangular" width={100} height={40} />
                        <Skeleton variant="rectangular" width={100} height={40} />
                    </Box>

                    <Box sx={styles.aboutBox}>
                        <Skeleton variant="text" width="30%" height={35} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="100%" />
                        <Skeleton variant="text" width="95%" />
                        <Skeleton variant="text" width="98%" />
                        <Skeleton variant="text" width="85%" />
                    </Box>

                    <Box sx={styles.featureBox}>
                        <Skeleton variant="text" width="20%" height={35} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="70%" />
                        <Skeleton variant="text" width="65%" />
                        <Skeleton variant="text" width="75%" />
                    </Box>

                    <Box sx={styles.requirementsBox}>
                        <Skeleton variant="text" width="35%" height={35} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="60%" />
                        <Skeleton variant="text" width="55%" />
                        <Skeleton variant="text" width="65%" />
                    </Box>
                </Box>

                <Box sx={styles.sidebar}>
                    <Box sx={styles.sidebarImageBox}>
                        <Skeleton
                            variant="rectangular"
                            width="100%"
                            height="100%"
                            animation="wave"
                        />
                    </Box>

                    <Skeleton
                        variant="text"
                        width="50%"
                        height={50}
                        sx={{ mx: 'auto', mb: 2 }}
                    />

                    <Skeleton
                        variant="rectangular"
                        width="100%"
                        height={48}
                        sx={{ mb: 2, borderRadius: 1 }}
                    />

                    <Box sx={styles.infoBox}>
                        <Skeleton variant="text" width="40%" height={30} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="50%" />
                        <Skeleton variant="text" width="70%" sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="50%" />
                        <Skeleton variant="text" width="60%" sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="50%" />
                        <Skeleton variant="text" width="55%" />
                    </Box>

                    <Box sx={styles.achievementsBox}>
                        <Skeleton variant="text" width="60%" height={30} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="30%" height={60} sx={{ mb: 1 }} />
                        <Skeleton variant="text" width="70%" sx={{ mb: 1 }} />
                        <Skeleton variant="rectangular" width="100%" height={36} sx={{ borderRadius: 1 }} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}