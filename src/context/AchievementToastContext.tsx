import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { AchievementToast } from '../components/toasts/AchievementToast';

interface AchievementToastData {
    id: string;
    title: string;
    description: string;
    iconUrl?: string;
    pointsReward?: number;
}

interface AchievementToastContextType {
    showToast: (data: AchievementToastData) => void;
}

const AchievementToastContext = createContext<AchievementToastContextType | undefined>(
    undefined
);

export function useAchievementToast() {
    const context = useContext(AchievementToastContext);
    if (!context) {
        throw new Error(
            'useAchievementToast must be used within AchievementToastProvider'
        );
    }
    return context;
}

interface AchievementToastProviderProps {
    children: ReactNode;
}

export function AchievementToastProvider({ children }: AchievementToastProviderProps) {
    const [queue, setQueue] = useState<AchievementToastData[]>([]);
    const [currentToast, setCurrentToast] = useState<AchievementToastData | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    const showToast = useCallback((data: AchievementToastData) => {
        setQueue((prev) => [...prev, data]);
    }, []);

    useEffect(() => {
        if (queue.length > 0 && !currentToast) {
            const [nextToast, ...remainingQueue] = queue;
            setCurrentToast(nextToast);
            setQueue(remainingQueue);
            setIsVisible(true);
        }
    }, [queue, currentToast]);

    useEffect(() => {
        if (currentToast && isVisible) {
            const hideTimer = setTimeout(() => {
                setIsVisible(false);
            }, 4000);

            const clearTimer = setTimeout(() => {
                setCurrentToast(null);
            }, 4500);

            return () => {
                clearTimeout(hideTimer);
                clearTimeout(clearTimer);
            };
        }
    }, [currentToast, isVisible]);

    return (
        <AchievementToastContext.Provider value={{ showToast }}>
            {children}
            {currentToast && (
                <AchievementToast
                    title={currentToast.title}
                    description={currentToast.description}
                    iconUrl={currentToast.iconUrl}
                    pointsReward={currentToast.pointsReward}
                    isVisible={isVisible}
                />
            )}
        </AchievementToastContext.Provider>
    );
}
