


// RootNavigation.js

import { createNavigationContainerRef } from '@react-navigation/native';
import { StackActions } from '@react-navigation/native';
import { setIsLogin, setToken } from './app/storage';

export const navigationRef = createNavigationContainerRef()

export function navigate(name, params) {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name, params);
    }
}

export function push(...args) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.push(...args));
    }
}

export function resetTabbar() {
    if (navigationRef.isReady()) {
        navigationRef.reset({
            index: 0,
            routes: [{ name: 'GP_tabBar' }],
       })
    }
}

export async function resetLogin() {
    await setIsLogin(false)
    await setToken('')
    if (navigationRef.isReady()) {

        console.log(navigationRef)
        
        let name = navigationRef.current.getCurrentRoute().name
        console.log(name)
        if (name === 'GP_phoneLoginView') {
            return
        }
        navigationRef.current.reset({
            index: 0,
            routes: [{ name: 'GP_phoneLoginView' }],
       })
    }
}
// add other navigation functions that you need and export them