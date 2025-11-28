import { useContext } from 'react'
import SecurityContext from "../context/SecurityContext.ts";

export function useSecurity() {
    const context = useContext(SecurityContext)
    if (!context) {
        throw new Error('useSecurity must be used within SecurityContextProvider')
    }
    return context
}