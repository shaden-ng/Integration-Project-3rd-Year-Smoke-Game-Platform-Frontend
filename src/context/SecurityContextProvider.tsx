import {type PropsWithChildren, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '../services/auth'
import {isExpired} from 'react-jwt'
import Keycloak from 'keycloak-js'
import type {User} from "../model/User.ts";

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined)
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        keycloak.init({
            onLoad: 'check-sso',
            pkceMethod: 'S256',
            checkLoginIframe: false
        }).then((authenticated) => {
            setIsInitialised(true)
            if (authenticated) {
                addAccessTokenToAuthHeader(keycloak.token)
                updateUserFromToken()
                 // console.log(keycloak.token) // TODO NIET VERWIJDEREN tot einde
            }
        }).catch(() => {
            setIsInitialised(true)
        })
    }, [])

    keycloak.onAuthSuccess = () => {
        addAccessTokenToAuthHeader(keycloak.token)
        updateUserFromToken()
    }

    keycloak.onAuthLogout = () => {
        removeAccessTokenFromAuthHeader()
        setLoggedInUser(undefined)
    }

    keycloak.onAuthError = () => {
        removeAccessTokenFromAuthHeader()
        setLoggedInUser(undefined)
    }

    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            addAccessTokenToAuthHeader(keycloak.token)
            updateUserFromToken()
        })
    }

    function login() {
        keycloak.login()
    }

    // function logout() {
    //     // keycloak.logout({ redirectUri: window.location.origin })
    //     // keycloak.logout().then(() => {
    //     //     window.location.href = `${window.location.origin}/login`
    //     // })
    // }

    function goToAccount() {
        window.location.href = `${import.meta.env.VITE_KC_URL}/realms/${import.meta.env.VITE_KC_REALM}/account?referrer=${import.meta.env.VITE_KC_CLIENT_ID}&referrer_uri=${window.location.origin}/login`;
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

        const username = keycloak.idTokenParsed.given_name || keycloak.idTokenParsed.preferred_username
        const realmRoles = keycloak.tokenParsed.realm_access?.roles ?? []

        setLoggedInUser({
            id: keycloak.idTokenParsed.sub!,
            userName: username,
            email: keycloak.idTokenParsed.email,
            points: keycloak.idTokenParsed.points,
            roles: realmRoles,
        })
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
                goToAccount,
                token: keycloak.token,
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}