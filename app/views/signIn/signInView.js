import React, { useEffect, useRef, useState } from 'react';
import {
    Text,
    View,
    StyleSheet,
    ImageBackground,
    TouchableWithoutFeedback,
    AppState,
    Image,
    Platform, PermissionsAndroid, ScrollView, Alert
} from 'react-native';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { Images } from '../../constants/Images';
import moment from 'moment';
import BackgroundTimer from 'react-native-background-timer';
import { MapView, Marker } from 'react-native-amap3d';
import { AMAMP_KEY } from '../../../config';
import * as AmapGeolocation from 'react-native-amap-geolocation';
// import {
//     addLocationListener,
//     Geolocation, init,
//     setLocatingWithReGeocode,
//     setNeedAddress,
//     start,
//     stop,
//     setDistanceFilter,
// } from 'react-native-amap-geolocation';
import { faceVerifyWithCertifyId, getMetaInfo } from '../../../AliyunTools';
import Toast from '../../components/toast/Toast';
import { ApiPath, PostAxios } from '../../api/api';
import AppBottomView from '../../components/appBottomView';
import Geolocation from '@react-native-community/geolocation';
import { isNumber } from "lodash";
import WebView from "react-native-webview";


let watchId;
const SignInView = (props) => {

    const navigation = useNavigation();
    const route = useRoute();
 
    const itemData = props.paramsData.itemData;
    // const itemData = {}
    const [typeSelectedIndex, setTypeSelectedIndex] = useState(0);

    const now = new Date().getTime() + 1000;

    const [currentTimeStamp, setCurrentTimeStamp] = useState(now);

    const appState = useRef(AppState.currentState);

    const [myLocation, setMyLocation] = useState({latitude: 0, longitude: 0});

    const mapViewRef = useRef();

    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
        });
    }, [navigation]);

    useEffect(() => {
        console.log('00000');
        let locationEmit = null;
        const initKey = async () => {
            if (Platform.OS === 'android') {
                await PermissionsAndroid.requestMultiple([
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
                ]);
            }
            await AmapGeolocation.init({
                android: AMAMP_KEY.ANDROID,
                ios: AMAMP_KEY.IOS,
            });

            console.log('111111');
            // android
            AmapGeolocation.setNeedAddress(true);
            AmapGeolocation.setMockEnable(false);
            // ios
            AmapGeolocation.setLocatingWithReGeocode(true);

            // android，5 秒请求一次定位
            AmapGeolocation.setInterval(30000);
            // ios，设备移动超过 10 米才会更新位置信息
            AmapGeolocation.setDistanceFilter(50);

            // AmapGeolocation.Geolocation.getCurrentPosition(({ coords, location }) => {
            //     console.log('获取到当前定位');
            //     console.log(coords);
            //     console.log(location);
            //     setMyLocation(location);
            //     mapViewRef.current?.moveCamera({target: location}, 100);
            // });
            // 开始连续定位
            AmapGeolocation.start();
            // 添加定位监听函数
            locationEmit = AmapGeolocation.addLocationListener((location) => {
                console.log('监听到当前定位');
                console.log(location);
                if (location.latitude) {
                    setMyLocation(location);
                    mapViewRef.current?.moveCamera({target: location}, 100);
                }
                // if (location.errorInfo) {
                //     Toast.show(location.errorInfo || '定位出错');
                // }
            });
        };
        initKey();

        return () => {
            console.log('清除定位监听');
            AmapGeolocation.stop();
            locationEmit?.remove();
        };
    }, []);

    useEffect(() => {
        //在组件加载时添加AppState事件侦听器，以便在应用程序从后台返回前台时触发
        const listener = AppState.addEventListener('change', handleAppStateChange);

        //在卸载组件时，删除事件侦听器，以避免内存泄漏。
        return () => {
            listener.remove();
            // AppState.removeEventListener('change', handleAppStateChange);
        };
    });

    const handleAppStateChange = (nextAppState) => {
        if (
            appState.current.match(/inactive|background/) &&
            nextAppState === 'active'
        ) {
            console.log(
                '应用程序已进入' + route.name + ' 页面!',
            );

            const nowStamp = new Date().getTime() + 500;
            setCurrentTimeStamp(nowStamp);
        }
        appState.current = nextAppState;
    };

    useEffect(() => {

        console.log('开启定时器');
        const timer = setInterval(() => {
            // console.log('进入定时器');

            setCurrentTimeStamp(currentTimeStamp => currentTimeStamp + 1000);
        }, 1000);
        return () => {
            console.log('清除定时器');
            clearInterval(timer);
        };

        // BackgroundTimer.runBackgroundTimer(() => {
        //     console.log('进入定时器');
        //     // eslint-disable-next-line no-shadow
        //     setCurrentTimeStamp(currentTimeStamp => currentTimeStamp + 1000);
        // }, 1000);
        // return () => {
        //     console.log('清除定时器');
        //     BackgroundTimer.stopBackgroundTimer(); //在此调用之后，所有后台代码停止运行
        // };
    }, []);

    // const webViewRef = useRef(null)

    // const lonRef = useRef(0)
    // const latRef = useRef(0)

    // // useEffect(() => {
    // //     getAuthToken()
    // //     loadData()
    // // }, [])  

    // const getDeviceLocation = () => {
    //     try {
    //       watchId = Geolocation.watchPosition(
    //         async (position) => {
    //             console.log('watchPosition', JSON.stringify(position));
    //             const {longitude, latitude} = position.coords
    //             if (longitude == lonRef.current && latitude == latRef.current) {
    //                 return
    //             }
    //             lonRef.current = longitude
    //             latRef.current = latitude
                
    //             setMyLocation({latitude: latitude, longitude: longitude})

    //             let locationData = JSON.stringify({"lon": longitude, "lat": latitude})
    //             // webViewRef.current?.injectJavaScript(`changeImage("${locationData}")`)
    //             webViewRef.current?.injectJavaScript(`
    //                 function toChangeLocation(){
    //                     window.currentLocation = '${locationData}';

    //                     // 手动触发位置变化事件，通知监听器
    //                     const event = new Event('currentLocationChanged');
    //                     event.detail = window.currentLocation; // 通过事件的 detail 属性传递新的位置信息
    //                     window.dispatchEvent(event);
    //                 }
    //                 setInterval(()=>{
    //                     toChangeLocation()
    //                 },500)
    //             `); 

    //             // 获取你地理编码位置
    //             // let response = await fetch(`http://172.16.17.234:3000/tianMap?lon=${longitude}&lat=${latitude}&tk=d122a5b598cccf132746823028d61a1b`);
    //             // let res = response.json()
    //             // console.log(res)
    //         },
    //         (error) => console.log(error),
    //         {
    //             enableHighAccuracy: true,
    //             timeout: 20000,
    //             maximumAge: 1000,
    //             accuracy: {
    //                 android: 'high',
    //                 ios: 'best',
    //             },
    //             // distanceFilter: 50, // 默认100m
    //             interval: 1000, // 安卓
    //         }
    //       );
    //       console.log('开始定位', watchId)
    //     } catch (error) {
    //         console.log(error)
    //     }
    // };
    
    //  // 请求位置权限
    // const requestLocationPermission = async () => {
    //     if (Platform.OS === 'ios') return;
    //     try {
    //         const granted = await PermissionsAndroid.request(
    //             PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    //             {
    //             title: '位置权限',
    //             message: 'App想要访问您的位置以便于可以定位打卡位置',
    //             buttonPositive: 'OK',
    //             },
    //         );
    //         if (granted === PermissionsAndroid.RESULTS.GRANTED) {
    //             console.log('Location permission granted');
    //             // 用户已授予位置权限，开始获取地理位置
    //             // getDeviceLocation();
    //             // startLocationWatch(); // 调用开始位置监视函数
    //         } else {
    //             console.log('Location permission denied');
    //             // 处理权限被拒绝的情况
    //             Alert.alert(
    //             '位置权限已被拒绝',
    //             '请启用定位服务以使用打卡功能。',
    //             );
    //         }
    //     } catch (err) {
    //         console.warn(err);
    //     }
    // };
    //  // 在屏幕聚焦时执行
    // useFocusEffect(
    //     React.useCallback(() => {

    //         Geolocation.setRNConfiguration({
    //             skipPermissionRequests: false,
    //             authorizationLevel: 'whenInUse',
    //             locationProvider: 'auto',
    //             enableBackgroundLocationUpdates: false 
    //         })

    //         isNumber(watchId) && Geolocation.clearWatch(watchId);
    //         watchId = undefined;
    //         requestLocationPermission();
    //         getDeviceLocation();
      
    //         return () => {
    //           clearLocationWatch();
    //         };
    //     }, []),
    // )

    //  // 清除位置监视
    // const clearLocationWatch = () => {
    //     console.log('清除定位', watchId)
    //     isNumber(watchId) && Geolocation.clearWatch(watchId);
    //     watchId = undefined;
    // };


    const onSignIn = async () => {
        if (!myLocation.longitude || !myLocation.latitude) {
            Toast.show('未获取到位置信息，请确保手机已经授权访问位置信息');
            return
        }
        if (!myLocation.address) {
            Toast.show('未获取到位置信息')
            return
        }
        
        authSuccess();
        // const metaInfo = await getMetaInfo();
        // console.log(metaInfo);
        // Toast.showOnlyLoading();
        // const res = await PostAxios(ApiPath.verifyFaceOfLivingFace, {
        //     metaInfo: typeof metaInfo === 'string' ? metaInfo : JSON.stringify(metaInfo),
        // });
        // Toast.hide();
        // const body = res.msg.body || {};
        //
        // if (body.code === '200') {
        //     const resultObject = body.resultObject || {};
        //     const certifyId = resultObject.certifyId;
        //     console.log(certifyId);
        //     const authRes = await faceVerifyWithCertifyId(certifyId);
        //     console.log(authRes);
        //     /**
        //      *     ZIMResponseSuccess  = 1000,     //采集成功并且服务端成功(人脸比对成功，或者证件宝服务端OCR/质量检测成功)[zim不会弹框处理]
        //      *     ZIMInternalError    = 1001,     //用户被动退出(极简核身没有取到协议、toyger启动失败、协议解析失败)[zim不会弹框处理]
        //      *     ZIMInterrupt        = 1003,     //用户主动退出(无相机权限、超时、用户取消)[zim会弹框处理]
        //      *     ZIMNetworkfail      = 2002,     //网络失败(标准zim流程，请求协议错误，oss上传失败)[zim不会弹框处理]
        //      *     ZIMTIMEError        = 2003,    //设备时间设置不对
        //      *     ZIMResponseFail     = 2006     //服务端validate失败(人脸比对失败或者证件宝OCR/质量检测失败)[zim不会弹框处理]
        //      */
        //     if (authRes.code === 1000) {
        //         authSuccess();
        //     } else if (authRes.code === 2006) {
        //         Toast.showLoading('',{showText: false, showLoading: true});
        //         const getVerifyInfo = await PostAxios(ApiPath.getVerifyInfoOfLivingFace, {certifyId: certifyId});
        //         Toast.hide();
        //         const body1 = getVerifyInfo.msg.body || {};
        //         if (body1.code === '200') {
        //             const resultObject1 = body1.resultObject || {};
        //             console.log(resultObject1);
        //             if (resultObject1.passed === 'F') {
        //                 authSuccess();
        //             } else {
        //                 Toast.showFail(authRes.title || '认证失败');
        //             }
        //         }
        //     } else {
        //         Toast.showFail(authRes.title || '认证失败');
        //     }
        // } else {
        //     Toast.showFail(body.message || '请求失败');
        // }
    };

    const authSuccess = () => {
        // 签到类型(0-现场测评，1-首次会议，2-末次会议)
        let signType = typeSelectedIndex
        if (typeSelectedIndex === 0) {
            signType = 1
        } else if (typeSelectedIndex === 1) {
            signType = 0
        }
        let data = {
            longLat: `${myLocation.longitude},${myLocation.latitude}`,
            signAddress: myLocation.address || '',
            projectId: itemData.projectId,
            signType 
        }
        navigation.navigate('GP_signInDetailView', {
            paramsData: data,
            itemData,
            typeIndex: typeSelectedIndex
        });
    };

    const renderInfo = () => {

        return (
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    项目信息
                </Text>
                {renderRow('项目名称', itemData.projectName || '')}
                {renderRow('被测评单位名称', itemData.evaluatedUnitName || '')}
                {renderRow('项目登记时间', itemData.creationTime || '')}
            </View>
        );
    };

    const renderRow = (title, value) => {
        return (
            <View style={styles.rowContainer}>
                <Text style={styles.title}>
                    {title}
                </Text>
                <Text style={[styles.title, {flex: 1, marginLeft: 10, textAlign: 'right'}]}>
                    {value}
                </Text>
            </View>
        );
    };

    const renderMapView = () => {
        
        if (!myLocation.latitude) {
            return null;
        }

        // const prefixPath = Platform.OS === 'ios' ? 'Static.bundle' : 'file:///android_asset'
        
        // return (
        //     <View style={{paddingHorizontal: 10, marginTop: 10, height: 200}}>
        //         <WebView
        //             ref={webViewRef}
        //             source={{uri: `${prefixPath}/amp.html`}}
        //             originWhitelist={['*']}
        //             style={{flex: 1}}
        //             javaScriptEnabled={true}
        //             // injectedJavaScript={`changeImage("");true`}
        //             scalesPageToFit={true}
        //             mixedContentMode="always"
        //             useWebKit={true}
        //             startInLoadingState={true}
        //             onMessage={e => console.log(e)}
        //             scrollEnabled={false}
                    
        //         /> 
        //     </View>
        // )

        
        return (
            <View style={{paddingHorizontal: 10, marginTop: 10, height: 200}}>
                <MapView
                    ref={mapViewRef}
                    style={{position: 'absolute', left: 0, top: 0, bottom: 0, right: 0}}
                    // myLocationEnabled={true}
                    // myLocationButtonEnabled={true}
                    zoomControlsEnabled={true}
                    labelsEnabled
                    initialCameraPosition={{
                        target: myLocation,
                        zoom: 15,
                    }}
                    onCameraIdle={() => {
                        // console.log('onCameraIdle');
                        // mapViewRef.current?.moveCamera({target: myLocation}, 100);
                    }}
                    onLoad={() => {
                        console.log('onLoad');
                        mapViewRef.current?.moveCamera({target: myLocation, zoom: 15});
                    }}
                    onLocation={e => {
                        console.log('定位完成');
                        console.log(e.nativeEvent.coords);
                        const location = {
                            latitude: e.nativeEvent.coords.latitude,
                            longitude: e.nativeEvent.coords.longitude,
                        };
                        setMyLocation(location);

                        mapViewRef.current?.moveCamera({target: location}, 100);
                    }}
                    // onCameraMove={({ nativeEvent }) => console.log(nativeEvent)}
                    // onCameraIdle={({ nativeEvent }) => console.log(nativeEvent)}
                >
                    <Marker
                        position={myLocation}
                        icon={Images.mapView_local}
                     />
                </MapView>
            </View>
        );
    };

    const renderStatus = () => {
        const titleArr = ['首次会议', '实施签到', '末次会议'];
        return (
            <View style={styles.statusRowContainer}>
                {
                    titleArr.map((item, index) => {
                        return (
                            <TouchableWithoutFeedback key={index} onPress={() => {
                                setTypeSelectedIndex(index)
                            }}>
                                <View key={index} style={[styles.statusBg, index === typeSelectedIndex ? {backgroundColor: '#1E67A7'} : {}]}>
                                    <Text style={styles.whiteText}>
                                        {item}
                                    </Text>
                                </View>
                            </TouchableWithoutFeedback>
                        );
                    })
                }
            </View>
        );

    };

    return (
        <View style={{flex: 1, backgroundColor: '#F5F5F5'}}>
            <ScrollView>
                {renderInfo()}
                {renderMapView()}
                {renderStatus()}

                <View style={styles.signInContainer}>
                    <TouchableWithoutFeedback onPress={onSignIn}>
                        <ImageBackground source={Images.signIn_bg} style={styles.signInBg}>
                            <Text style={[styles.whiteText, {fontSize: 19, marginBottom: 20}]}>
                                签到
                            </Text>
                            <Text style={[styles.whiteText, {fontSize: 16}]}>
                                {moment(currentTimeStamp).format('HH:mm:ss')}
                            </Text>
                        </ImageBackground>
                    </TouchableWithoutFeedback>

                    <Text style={{fontSize: 13, color: '#FB3930', marginTop: 15}}>
                        提示：请在项目测评地范围200米内进行打卡
                    </Text> 
                </View>
                {/* <AppBottomView/> */}
            </ScrollView>
        </View>
    );

};


const styles = StyleSheet.create({
    infoContainer: {
        backgroundColor: '#fff',
        margin: 10,
        padding: 15,
        borderRadius: 4,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },

    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
    },

    title: {
        fontSize: 14,
        color: '#666',
    },

    signInContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
        paddingBottom: 20
    },

    signInBg: {
        width: 150,
        height: 150,
        alignItems: 'center',
        justifyContent: 'center',
    },

    whiteText: {
        fontSize: 14,
        color: '#fff',
    },

    statusRowContainer: {
        flexDirection: 'row',
        marginTop: 25,
        paddingHorizontal: 10,
    },

    statusBg: {
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 18,
        height: 36,
        paddingHorizontal: 15,
        backgroundColor: '#BBBFCF',
        marginRight: 15,
    },
});

export default SignInView;
