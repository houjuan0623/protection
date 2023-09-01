import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOGIN_PHONE_KEY, LOGIN_TOKEN_KEY } from '../../config';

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




export {
    getToken,
    setToken,
    getLastLoginPhone,
    setLastLoginPhone,
};
