import AsyncStorage from '@react-native-async-storage/async-storage';
import { CURRENT_BACK_TASK_ID, CURRENT_BACK_TASK_TIME, IS_LOGIN_KEY, LOGIN_PHONE_KEY, LOGIN_TOKEN_KEY, USER_INFO_KEY } from '../../config';

const getToken = async () => {
    return await AsyncStorage.getItem(LOGIN_TOKEN_KEY);
};

const setToken = async (token) => {
    await AsyncStorage.setItem(LOGIN_TOKEN_KEY, token);
};

const getLastLoginPhone = async () => {
    return await AsyncStorage.getItem(LOGIN_PHONE_KEY);
};

const setLastLoginPhone = async (phone) => {
    await AsyncStorage.setItem(LOGIN_PHONE_KEY, phone);
};

const getUserInfo = async () => {
    const userInfo = await AsyncStorage.getItem(USER_INFO_KEY);
    return JSON.parse(userInfo || '{}')
}

const setUserInfo = async (userInfo) => {
    await AsyncStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
   
}

const mergeUserInfo = async (userInfo) => {
    await AsyncStorage.mergeItem(USER_INFO_KEY, JSON.stringify(userInfo));
}


const getIsLogin = async () => {
    let isLogin = await AsyncStorage.getItem(IS_LOGIN_KEY);
    return isLogin === "1"
};

const setIsLogin = async (isLogin) => {
    let saveIsLogin = isLogin ? "1" : "0";
    if (!isLogin) {
       await setToken('') 
    }
    await AsyncStorage.setItem(IS_LOGIN_KEY, saveIsLogin);
};

const getCurrentBackTaskId = async () => {
    const str = await AsyncStorage.getItem(CURRENT_BACK_TASK_ID);
    return str
}

const setCurrentBackTaskId = async (value) => {
    await AsyncStorage.setItem(CURRENT_BACK_TASK_ID, value);
}

const getCurrentBackTaskTime = async () => {
    const str = await AsyncStorage.getItem(CURRENT_BACK_TASK_TIME);
    return str
}

const setCurrentBackTaskTime = async (value) => {
    await AsyncStorage.setItem(CURRENT_BACK_TASK_TIME, value);
}


export {
    getToken,
    setToken,
    getLastLoginPhone,
    setLastLoginPhone,
    getUserInfo,
    setUserInfo,
    mergeUserInfo,
    getIsLogin,
    setIsLogin,
    getCurrentBackTaskId,
    setCurrentBackTaskId,
    getCurrentBackTaskTime,
    setCurrentBackTaskTime,
};

/**
 * {
"accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJkZXZpY2VUeXBlIjoiYXBwIiwidXNlcl9uYW1lIjoiMTU2Mzk5NDI4MjIiLCJvcmdJZCI6IjE2ODg0ODA0NTc0NTg1OTc4OTAiLCJjbGllbnRfaWQiOiJjbGllbnQiLCJpc0ZpcnN0IjoiMSIsImxvZ2luX3RpbWUiOiIyMDIzLTA5LTA2IDA5OjA4OjM3Iiwic2NvcGUiOlsidXNlciJdLCJhcHBJZCI6ImR1Y2hhamlnb3UiLCJuYW1lIjoiMTU3MzcxNTUwNjciLCJpZCI6IjE2OTg4NzIzNTE0OTM1OTEwNDEiLCJleHAiOjE2OTM5Njk3MTcsImp0aSI6ImYyZGQwMTUwLTNjODItNGJlOS1iYTQ2LWE5ZTdiNThiOTkxYiIsImFjY291bnQiOiIxNTYzOTk0MjgyMiJ9.HHRCNktzagWvB72N-OAc9mld2j9I27JpbA057KZw9UNr0v1vUV9IV-n4uWnrq2POlgCwnv86b-TuUxWUjcer874iLWA1rV5c3CRUzbdnkoQV4kigGepSddHIiNk5OxLyEmx-WRcUZU82zNKf_kk0YolPrDlakEqeTdOigH1S3E0",
"account": "15639942822",
"appId": "duchajigou",
"deviceType": "app",
"expiresIn": "7199",
"id": "1698872351493591041",
"isFirst": "1",
"isOuter": false,
"loginTime": "2023-09-06 09:08:37",
"name": "15737155067",
"orgId": "1688480457458597890",
"refreshToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJkZXZpY2VUeXBlIjoiYXBwIiwidXNlcl9uYW1lIjoiMTU2Mzk5NDI4MjIiLCJvcmdJZCI6IjE2ODg0ODA0NTc0NTg1OTc4OTAiLCJjbGllbnRfaWQiOiJjbGllbnQiLCJpc0ZpcnN0IjoiMSIsImxvZ2luX3RpbWUiOiIyMDIzLTA5LTA2IDA5OjA4OjM3Iiwic2NvcGUiOlsidXNlciJdLCJhcHBJZCI6ImR1Y2hhamlnb3UiLCJhdGkiOiJmMmRkMDE1MC0zYzgyLTRiZTktYmE0Ni1hOWU3YjU4Yjk5MWIiLCJuYW1lIjoiMTU3MzcxNTUwNjciLCJpZCI6IjE2OTg4NzIzNTE0OTM1OTEwNDEiLCJleHAiOjE2OTQyMjE3MTcsImp0aSI6IjAyNjcwM2U4LWQyYTEtNDczOC1hZTdkLTkwY2NjZTVhZjljYyIsImFjY291bnQiOiIxNTYzOTk0MjgyMiJ9.bWfAW8pqcAPtly6WZ1tmQFtmp898iXFr6N9wgAD3VN-itEbPh2HrcAIbkAxNZ0uj4nn7BWFbummt7_KgNhFd5itW0mL4gbJaDhZ5JVTaObZuql6bmlgsyk_HW9oSDQm8jOt9Q42wesmmLIdyMS8iQ2M_6aiWumK8d_SnYlTA1ZI",
"userId": "1698872351493591041"
}
 */