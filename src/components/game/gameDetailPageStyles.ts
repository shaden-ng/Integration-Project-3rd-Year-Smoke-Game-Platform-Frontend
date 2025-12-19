export const styles = {
    container: {
        maxWidth: 1100,
        mx: 'auto',
        p: 2
    },
    mainFlex: {
        display: 'flex',
        gap: 2
    },
    bannerBox: {
        height: 450,
        backgroundColor: '#b8c2c3',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mb: 2
    },
    tabs: {
        borderBottom: 1,
        borderColor: 'divider',
        mb: 2,
        backgroundColor: '#d3d4df',
        '& .MuiTab-root': {
            color: 'black',
            '&.Mui-selected': {
                color: 'black'
            }
        }
    },
    aboutBox: {
        border: '1px solid #ddd',
        p: 2,
        mb: 2,
        backgroundColor: '#b2b4c3'
    },
    featureBox: {
        border: '1px solid #ddd',
        p: 2,
        mb: 2,
        backgroundColor: '#b2b4c3'
    },
    requirementsBox: {
        border: '1px solid #ddd',
        p: 2,
        backgroundColor: '#b2b4c3'
    },
    sidebar: {
        width: 280,
        flexShrink: 0
    },
    sidebarImageBox: {
        width: '100%',
        height: 150,
        backgroundColor: '#ccc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid #999',
        mb: 2
    },
    priceButton: (isInLibrary: boolean) => ({
        mb: 1,
        backgroundColor: isInLibrary ? '#4caf50' : '#000',
        '&:hover': {
            backgroundColor: isInLibrary ? '#4caf50' : '#333'
        },
        '&.Mui-disabled': {
            backgroundColor: '#4caf50',
            color: 'white',
            opacity: 1
        }
    }),
    infoBox: {
        border: '1px solid #ddd',
        p: 2,
        mb: 2,
        backgroundColor: '#b2b4c3'
    },
    achievementsBox: {
        border: '1px solid #ddd',
        p: 2,
        textAlign: 'center',
        backgroundColor: '#b2b4c3'
    }
};
