"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface QuickAddContextType {
    showQuickAddPopup: boolean;
    setShowQuickAddPopup: (show: boolean) => void;
}

const QuickAddContext = createContext<QuickAddContextType | undefined>(undefined);

export function QuickAddProvider({ children }: { children: ReactNode }) {
    const [showQuickAddPopup, setShowQuickAddPopup] = useState(false);

    return (
        <QuickAddContext.Provider value={{ showQuickAddPopup, setShowQuickAddPopup }}>
            {children}
        </QuickAddContext.Provider>
    );
}

export function useQuickAdd() {
    const context = useContext(QuickAddContext);
    if (!context) {
        throw new Error('useQuickAdd must be used within QuickAddProvider');
    }
    return context;
}
