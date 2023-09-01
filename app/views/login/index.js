
import React, { useEffect } from 'react';
import {
    Alert,
    Image, Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { Images } from '../../constants/Images';
import { useNavigation } from '@react-navigation/native';
import * as OnePass from '../../../AliyunTools';
import Toast from '../../components/toast/Toast';
import { AMAMP_KEY } from "../../../config";


const LoginView = () => {

    const dimensions = useWindowDimensions();

    const navigation = useNavigation();

    useEffect(() => {
        console.log('开始监听');
       const emit = OnePass.addListener(OnePass.EVENTS.onTokenSuccess, async (res) => {
               try {
                   /**
                    *   授权页控件点击事件：700000（点击授权页返回按钮）、700001（点击切换其他登录方式）、
                    *  *          700002（点击登录按钮事件，根据返回字典里面的 "isChecked"字段来区分check box是否被选中，只有被选中的时候内部才会去获取Token）、
                    *  700003（点击check box事件）、700004（点击协议富文本文字）
                    *  接口回调其他事件：600001（授权页唤起成功）、600002（授权页唤起失败）、600000（成功获取Token）、600011（获取Token失败）、
                    *  *          600015（获取Token超时）、600013（运营商维护升级，该功能不可用）、600014（运营商维护升级，该功能已达最大调用次数）
                    */
                   console.log('授权页面响应数据');
                   console.log(res);
                   const code = Platform.select({
                       android: res.code,
                       ios: res.resultCode,
                   });
                   if (code === '600001') {
                       console.log('弹起授权页成功');
                   } else if (code === '700000') {
                       console.log('点击了授权页的返回');
                       await OnePass.quitLoginPage();
                   } else if (code === '700001') {
                       console.log('点击切换其他登录方式按钮');
                       await OnePass.quitLoginPage();
                       onOtherLogin();
                   } else if (code === '700002') {
                       console.log('点击了登录按钮');
                       const isChecked = res.isChecked;
                       console.log(isChecked);
                   } else if (code === '700003') {
                       console.log('点击check box');
                   } else if (code === '700004') {
                       console.log('点击了协议富文本');
                   } else if (code === '600000') {
                       // 点击登录按钮获取登录Token成功回调
                       const token = res.token;
                       console.log(token);
                       await OnePass.hideLoginLoading();
                       await OnePass.quitLoginPage();
                       // 请求服务端获取手机号
                       navigation.reset({
                           index: 0,
                           routes: [{ name: 'GP_tabBar' }]
                       })

                   } else {
                      Toast.show( res.msg || '获取登录Token失败');
                   }
               } catch (error) {
                   console.error('捕获错误', error);
               }
           });
       return () => {
           console.log('清除监听');
           emit.remove();
       };
    });

    const onLogin = async () => {
        // navigation.reset({
        //     index: 0,
        //     routes: [{ name: 'GP_tabBar' }]
        // })
        navigation.navigate('GP_faceAuthView');

        // const operatorType = await OnePass.getOperatorType();
        // console.log(operatorType);

        // try {
        //     await OnePass.checkEnvAvailable();
        //     await OnePass.prefetch();
        //
        //     const config = {
        //         logoImgPath: 'app_logo',
        //     };
        //     console.log('App.onePass()', config);
        //     await OnePass.setDialogUIConfig(config);
        //     await OnePass.onePass();
        //
        // } catch (error) {
        //     console.log(error.message);
        //     try {
        //         const message = JSON.parse(error.message);
        //         Toast.show(message.msg);
        //     } catch (e) {
        //         Toast.show(error.message);
        //     }
        // }
    };

    const onOtherLogin = () => {

        navigation.navigate('GP_phoneLoginView');
    };

    return (
        <View style={{flex: 1, backgroundColor: '#ffffff'}}>
           <View style={styles.logoContainer}>
               <Image source={Images.login_logo}/>
           </View>
            <Text style={styles.appName}>
                网络安全等级保护测评活动监督平台
            </Text>
            {/*<Text style={[styles.appName, {marginTop: 50}]}>*/}
            {/*    150****3710*/}
            {/*</Text>*/}
            {/*<Text style={styles.subTitle}>*/}
            {/*    中国移动提供认证服务*/}
            {/*</Text>*/}
            <TouchableOpacity onPress={onLogin}>
                <View style={{marginTop: 50, marginBottom: 25, marginHorizontal: 25, height: 45, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                       本机号码一键登录
                    </Text>
                </View>
            </TouchableOpacity>
            <Text style={[styles.subTitle, {marginTop: 0, color: '#333', fontSize: 15}]}
                onPress={onOtherLogin}
            >
                其他手机号登录
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    logoContainer: {
        marginTop: 150,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    appName: {
        fontSize: 20,
        color: '#333',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    subTitle: {
        color: '#999',
        fontSize: 11,
        marginTop: 8,
        textAlign: 'center',
    },
});


export default LoginView;
