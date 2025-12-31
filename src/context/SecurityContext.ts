import {createContext} from 'react'
import type {User} from "../model/User.ts";

export type SecurityContext = {
    isInitialised: boolean
    isAuthenticated: () => boolean
    loggedInUser: User | undefined
    login: () => void
    goToAccount: () => void
    token?: string
}

export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: () => {},
    goToAccount: () => {},
    token: ''
})
