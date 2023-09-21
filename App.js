/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import React, { useEffect } from 'react';
import {
    Platform,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import RNScreens from 'react-native-screens';
import AppContainer from './AppContainer';
import { AMapSdk } from 'react-native-amap3d';
import { ALIYUN_ONEPASS_KEY, AMAMP_KEY } from './config';
import { RootSiblingParent } from 'react-native-root-siblings';
import * as OnePass from './AliyunTools';
import { setIsLogin, setToken } from './app/storage';

RNScreens.enableScreens();

const App = () => {

    useEffect(() => {
        loginOut()
        
        AMapSdk.init(
            Platform.select({
                android: AMAMP_KEY.ANDROID,
                ios: AMAMP_KEY.IOS,
            })
        );

        // const initAliyunOnepass = async () => {
        //     try {
        //         await OnePass.init(
        //             Platform.select({
        //                 android: ALIYUN_ONEPASS_KEY.android,
        //                 ios: ALIYUN_ONEPASS_KEY.ios,
        //             })
        //         );
        //     } catch (error) {
        //         console.log(error);
        //     }
        // };
        // initAliyunOnepass();
    }, []);

    const loginOut = async () => {
        await setIsLogin(false)
        await setToken('')
    }

    return (
        <RootSiblingParent>
            <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
                <StatusBar
                    barStyle={'dark-content'}
                    translucent={Platform.OS === 'android'}
                    backgroundColor={Platform.OS === 'android' ? 'transparent' : '#fff'}
                />
                <AppContainer/>
            </SafeAreaView>
        </RootSiblingParent>
    );
};


export default App;
