import { createContext } from "react";

export const MainContext = createContext()

export function ContextProvider({ children }) {
    return (
        <MainContext.Provider value={{}}>
            {children}
        </MainContext.Provider>
    )
}