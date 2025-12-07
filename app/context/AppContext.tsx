"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface AppContextType {
    showQuickAddPopup: boolean;
    setShowQuickAddPopup: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [showQuickAddPopup, setShowQuickAddPopup] = useState(false);

    return (
        <AppContext.Provider value={{ showQuickAddPopup, setShowQuickAddPopup }}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
}

export type { AppContextType };
