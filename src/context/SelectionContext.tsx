"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SelectionContextType {
    selectedPlan: string | null;
    setSelectedPlan: (plan: string | null) => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export function SelectionProvider({ children }: { children: ReactNode }) {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

    return (
        <SelectionContext.Provider value={{ selectedPlan, setSelectedPlan }}>
            {children}
        </SelectionContext.Provider>
    );
}

export function useSelection() {
    const context = useContext(SelectionContext);
    if (context === undefined) {
        throw new Error('useSelection must be used within a SelectionProvider');
    }
    return context;
}
