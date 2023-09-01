
import React, { useCallback, useEffect, useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ApiPath, PostAxios } from '../../api/api';
import Toast from '../../components/toast/Toast';
import { Images } from '../../constants/Images';
import { getLastLoginPhone, getToken, setLastLoginPhone, setToken } from "../../storage";


const PhoneLogin = () => {


    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '',
            headerStyle: {
                backgroundColor: '#f5f5f5',
            },
            headerShown: false
        });

    }, [navigation]);

    const [isFinished, setIsFinished] = useState(false);
    useEffect(() => {
        const getLoginState = async () => {
            try {
                const token = await getToken();
                if (token) {
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'GP_tabBar' }],
                    });
                    return;
                }
                setIsFinished(true);
                navigation.setOptions({
                    title: '登录',
                    headerStyle: {
                        backgroundColor: '#fff',
                    },
                    headerShown: true
                });
            } catch (e) {
                setIsFinished(true);
                navigation.setOptions({
                    title: '登录',
                    headerStyle: {
                        backgroundColor: '#fff',
                    },
                    headerShown: true
                });
            }
        };
        getLoginState();
    }, [navigation]);


    const phoneReg = /^1\d{10}$/;


    const [phone, setPhone] = useState('');
    const [code, setCode] = useState('');
    const [getCodeText, setGetCodeText] = useState('获取验证码');
    const [getCodeStatus, setGetCodeStatus] = useState(0);  // 0 正常状态  1 倒计时开始状态   2 倒计时结束
    let countdownTime = 60;

    // 根据手机号判断是否是注册还是登录
    const [isRegister, setIsRegister] = useState(true);


    const enableGetCode = getCodeStatus !== 1 && phone.trim().length > 0;

    const getPhone = useCallback(async() => {
        const phone = await getLastLoginPhone();
        setPhone(phone || '');
    }, []);

    useEffect(() => {
        console.log('Component mounted');
        getPhone();
        return () => {
            // 在组件卸载时执行的代码
            console.log('Component unmounted');
        };
    }, [getPhone]);

    const onCountdown = async () => {
        if (!enableGetCode) { return; }

        if (!phoneReg.test(phone)) {
             Toast.show('手机号格式不正确');
             return;
        }
        Toast.showOnlyLoading();
        const res = await PostAxios(ApiPath.getCode, {phoneNumber: phone});
        Toast.hide();
        if (res.success === true) {
            if (!parseInt(res.code, 10)) {
                Toast.showFail(res.code);
            } else {
                startTimer();
            }
        } else {
            Toast.showFail('获取验证码失败');
        }
    };

    const startTimer = () => {
        setGetCodeStatus(1);
        setGetCodeText(`${countdownTime}秒后重新发送`);

        const timer = setInterval(() => {
            const currTime = countdownTime - 1;
            if (currTime <= 0) {
                countdownTime = 60;
                setGetCodeStatus(2);
                setGetCodeText('重新发送');
                clearInterval(timer);
            } else {
                countdownTime = currTime;
                setGetCodeText(`${currTime}秒后重新发送`);
            }
        }, 1000);
    };

    const onLogin = async () => {
        if (!phone) {
            Toast.show('请输入手机号');
            return;
        }
        if (!phoneReg.test(phone)) {
            Toast.show('手机号格式不正确');
            return;
        }
        if (isRegister && !code) {
            Toast.show('请输入验证码');
            return;
        }
        setLastLoginPhone(phone)
        await setToken('token');
        // navigation.navigate('GP_faceAuthView');

        navigation.reset({
            index: 0,
            routes: [{ name: 'GP_tabBar' }],
        });
    };

    if (!isFinished) {
        return (
            <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
                <View style={[styles.logoContainer, { marginTop: 250 }]}>
                    <Image source={Images.login_logo}/>
                </View>
            </View>
        )
    }

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView>
                <View style={styles.logoContainer}>
                    <Image source={Images.login_logo}/>
                </View>
                <Text style={styles.appName}>
                    网络安全等级保护测评活动监督平台
                </Text>
                <View style={styles.formContainer}>
                    <View style={styles.formRow}>
                        <Text style={styles.title}>
                            手机号
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder={'请输入手机号'}
                            placeholderTextColor={'#999'}
                            keyboardType={'number-pad'}
                            maxLength={11}
                            value={phone}
                            onChangeText={text => setPhone(text)}
                        />
                    </View>
                    {
                        isRegister ?
                            <View style={styles.formRow}>
                                <Text style={styles.title}>
                                    验证码
                                </Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder={'请输入验证码'}
                                    placeholderTextColor={'#999'}
                                    keyboardType={'number-pad'}
                                    maxLength={6}
                                    value={code}
                                    onChangeText={text => setCode(text)}
                                />
                                <TouchableWithoutFeedback onPress={onCountdown}>
                                    <View style={{justifyContent: 'center', alignItems: 'center', position: 'absolute', right: 0,
                                        backgroundColor: '#1E67A7', borderRadius: 5, paddingHorizontal: 10, paddingVertical: 10,
                                        opacity: enableGetCode ? 1 : 0.3, marginRight: 15,
                                    }}>
                                        <Text style={{fontSize: 14, color: '#fff'}}>
                                            {getCodeText}
                                        </Text>
                                    </View>
                                </TouchableWithoutFeedback>
                            </View> : null
                    }

                </View>
            </ScrollView>

            <TouchableOpacity onPress={onLogin}>
                <View style={{marginVertical: 20, marginHorizontal: 25, height: 50, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        下一步
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    logoContainer: {
        marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    appName: {
        fontSize: 20,
        color: '#333',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    formContainer: {
        backgroundColor: '#fff',
        borderRadius: 5,
        marginTop: 30,
        marginHorizontal: 15,
        // padding: 15,
    },
    formRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        height: 55,
        paddingHorizontal: 15,
    },
    title: {
        fontSize: 16,
        color: '#333',
        minWidth: 80,
    },
    input: {
        fontSize: 16,
        color: '#666',
        flex: 1,
    },
});

export default PhoneLogin;
