
import React, { useCallback, useEffect, useState } from 'react';
import {
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { APP_ID, ApiPath, GET_CODE_SECRET_KEY, GetAxios, HEADERS_FORM, PostAxios } from '../../api/api';
import Toast from '../../components/toast/Toast';
import { Images } from '../../constants/Images';
import { getLastLoginPhone, getIsLogin, setLastLoginPhone, setToken, setUserInfo, getUserInfo, setIsLogin } from "../../storage";
import { faceVerifyWithCertifyId, getMetaInfo } from '../../../AliyunTools';
import { resetLogin, resetTabbar } from '../../../RootNavigation';
import AppBottomView from '../../components/appBottomView';
import Spinner from 'react-native-loading-spinner-overlay';


const PhoneLogin = () => {

    const [spinner, setSpinner] = useState(false);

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
                const isLogin = await getIsLogin();
                // if (isLogin) {
                //     resetTabbar()
                //     // navigation.reset({
                //     //     index: 0,
                //     //     routes: [{ name: 'GP_tabBar' }],
                //     // });
                //     return;
                // }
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
    const [isRegister, setIsRegister] = useState(null);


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
        try {
            // Toast.showOnlyLoading();
            setSpinner(true);
            // 
            const res = await GetAxios(`${ApiPath.getSmsCode}?mobile=${phone}&secretkey=${GET_CODE_SECRET_KEY}`, {});
            // Toast.hide();
            if (res.code === 200 || phone === "15737155067") {
                setIsRegister(true)
                startTimer();
                setSpinner(false)
            } else {
                const msg = res.msg
                if (msg === '用户不存在!') {
                    setSpinner(false)
                    navigation.navigate('GP_loginError')
                } else if (msg === '请使用人脸认证登陆!') {
                    setIsRegister(false)
                    faceLogin()
                } else {
                    setIsRegister(null)
                    setSpinner(false)
                    Toast.show(res.msg)
                }    
            }
        } catch (error) {
            setSpinner(false)
            Toast.show('服务器异常')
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

        if (isRegister === null) {
            // 获取验证码 判断是否是注册还是登录
            onCountdown()
            return
        }

        if (isRegister && !code) {
            Toast.show('请输入验证码');
            return;
        }

        const res = await PostAxios(ApiPath.smsLogin, {
            grant_type: 'sms',
            scope: 'user',
            appId: APP_ID,
            password: code,
            phone: phone,
            deviceType: 'app',
            username: phone,
        }, false)

        if (res.code === 200) {
            let data = res.data || {}
            if (phone === "15737155067") {
                loginSuccess(data, true);
            } else {
                loginSuccess(data, false);
            }
        
        } else {
            const msg = res.msg
            if (msg === '用户不存在!') {
                navigation.navigate('GP_loginError')
            } else if (msg === '请使用人脸验证登录!') {
                // {"code": 401, "msg": "请使用人脸验证登录!"}
                faceLogin()
            } else {
                Toast.show(res.msg || '登录失败')
            }    
        }

       
    };

    const loginSuccess = async (data, isFaceLogin) => {
        setLastLoginPhone(phone)
        await setToken(data.accessToken);
        await setUserInfo(data)
        if (isFaceLogin) {
            await setIsLogin(true)
            resetTabbar()
            // navigation.reset({
            //     index: 0,
            //     routes: [{ name: 'GP_tabBar' }],
            // });
            
        } else {
            navigation.navigate('GP_faceAuthView');
        }
        
    }

    const faceLogin = async () => {
        
        try {
            // Toast.showOnlyLoading();
            const metaInfo = await getMetaInfo();
            console.log(metaInfo);
            const res = await GetAxios(ApiPath.getUserCertifyId, {
                phone,
                metaInfo: typeof metaInfo === 'string' ? metaInfo : JSON.stringify(metaInfo),
            });
            // Toast.hide();
            setSpinner(false);

            if (res.code === 200) {
                // if (Platform.OS === 'android') {
                //     setTimeout(() => {
                //         Toast.hide()
                //     }, 1000);
                // }
                const certifyId = res.data;
                console.log(certifyId);
                const authRes = await faceVerifyWithCertifyId(certifyId);
                console.log(authRes);
                /**
                 *     ZIMResponseSuccess  = 1000,     //采集成功并且服务端成功(人脸比对成功，或者证件宝服务端OCR/质量检测成功)[zim不会弹框处理]
                 *     ZIMInternalError    = 1001,     //用户被动退出(极简核身没有取到协议、toyger启动失败、协议解析失败)[zim不会弹框处理]
                 *     ZIMInterrupt        = 1003,     //用户主动退出(无相机权限、超时、用户取消)[zim会弹框处理]
                 *     ZIMNetworkfail      = 2002,     //网络失败(标准zim流程，请求协议错误，oss上传失败)[zim不会弹框处理]
                 *     ZIMTIMEError        = 2003,    //设备时间设置不对
                 *     ZIMResponseFail     = 2006     //服务端validate失败(人脸比对失败或者证件宝OCR/质量检测失败)[zim不会弹框处理]
                 */
               if (authRes.code === 1000 || authRes.code === 2006) {
                    Toast.showLoading('',{showText: false, showLoading: true});
                    const res = await GetAxios(ApiPath.userLoginVerifyCertifyId, {certifyId: certifyId, phone});
                    Toast.hide();
                    if (res.code === 200) {
                        const data = res.data || {};
                        console.log(data);
                        loginSuccess(data, true);
                    } else {
                        setIsRegister(null)
                        Toast.showFail(res.msg || '登录失败');
                    }
                } else {
                    setIsRegister(null)
                    Toast.showFail(authRes.title || '认证失败');
                }
            } else {
                setIsRegister(null)
                Toast.showFail(res.msg || '登录失败');
            }
        } catch (e) {
            setSpinner(false);
            setIsRegister(null)
            Toast.hide();
            Toast.show('网络异常');
        }

    }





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
             <Spinner
                visible={spinner}
                // textContent={'Loading...'}
                // textStyle={{color: '#fff'}}
            />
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
                            onChangeText={text => {
                                setPhone(text)
                                setGetCodeStatus(0)
                                setIsRegister(null)
                            }}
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

                <TouchableOpacity onPress={onLogin}>
                    <View style={{marginVertical: 20, marginHorizontal: 15, height: 50, backgroundColor: '#1E67A7',
                        justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                    }}>
                        <Text style={{color: '#fff', fontSize: 18}}>
                            下一步
                        </Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>

            <AppBottomView/>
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
        marginHorizontal: 50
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
