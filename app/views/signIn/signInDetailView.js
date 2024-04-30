

import React, { useEffect, useState } from 'react';
import {
    DeviceEventEmitter,
    Image, Keyboard, PermissionsAndroid, Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { StackActions, useNavigation, useRoute } from "@react-navigation/native";
import { Images } from '../../constants/Images';
import ImagePicker from 'react-native-image-crop-picker';
import ImageMarker, { ImageFormat, Position, TextBackgroundType } from 'react-native-image-marker';
import Modal from "react-native-modal";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ImageView from "react-native-image-viewing";
import moment from "moment";
import { ApiPath, PostAxios, UploadFile } from "../../api/api";
import Toast from '../../components/toast/Toast';
import AppBottomView from '../../components/appBottomView';
import {launchCamera} from 'react-native-image-picker';
import BackgroundFetch from "react-native-background-fetch";
import { getCurrentBackTaskId, getCurrentBackTaskTime, setCurrentBackTaskTime } from '../../storage';
import { AMAMP_KEY } from '../../../config';
import * as AmapGeolocation from 'react-native-amap-geolocation';

const SignInDetailView = () => {

    const navigation = useNavigation();
    const route = useRoute();

    const [remarks, setRemarks] = useState('');
    const [imageSource, setImageSource] = useState('');
    const [isShowModal, setIsShowModal] = useState(false);

    const insets = useSafeAreaInsets();

    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
            headerTitleStyle: {fontSize: Platform.OS === 'android' ? 16 : 17},
        });
        // initBackgroundFetch();
    }, [navigation]);

    const uploadImage = async (fileUrl) => {
        Toast.showLoading('正在上传图片...')
        try {
            // const formData = new FormData()
            // formData.append('file', {uri: fileUrl});
            const res = await UploadFile({uri: fileUrl, type: imageSource.type, name: imageSource.name});
            Toast.hide()
            if (res.code === 200) {
                const fileId = res.msg
                return fileId
            } else {
                Toast.show('图片上传失败')
            }
        } catch (error) {
            console.log(error)
            Toast.show('服务端异常')
        }
        
    }

    const onSignIn = async () => {
        const fileUrl = imageSource.uri
        if (!fileUrl) {
            Toast.show('请先拍摄照片')
            return
        }
       
        try {
            const fileId = await uploadImage(fileUrl)

            if (!fileId) { return }
            let paramsData = route.params.paramsData
            paramsData['signRemark'] = remarks
            paramsData['signPhoto'] = fileId
            Toast.showOnlyLoading()
            const res = await PostAxios(ApiPath.projectSave, paramsData);
            Toast.hide()
            if (res.code === 200) {
                // initBackgroundFetch();
                Toast.show('签到成功')
                DeviceEventEmitter.emit('refreshProjectList')
                setTimeout(() => {
                    navigation.dispatch(StackActions.popToTop())
                }, 1000)
            } else {
                Toast.show(res.msg || '签到失败')
            }
        } catch (error) {
            Toast.show('服务器异常')
        }
        
    }

    const initBackgroundFetch = async () => {
        // let taskId = await getCurrentBackTaskId()
        // if (taskId) {
        //     BackgroundFetch.stop(taskId);
        // }
        BackgroundFetch.stop();
         // BackgroundFetch event handler.
        const onEvent = async (taskId) => {
            console.log('[BackgroundFetch] task: ', taskId);
            // Do your background work...
            // 存储时间
            let timeStr = await getCurrentBackTaskTime();
            if (!timeStr) {
                timeStr = '0'
            }
            let time = parseInt(timeStr)
            time+=15
            // if (time >= 15 * 4 * 2) { // 2个小时
                // // 获取定位 上传
                // // 测试
                // PostAxios('http://172.16.17.44:9528/test', {
                //     'longitude': '0',
                //     'latitude': '0',
                //     'address': '获取定位之前调用',
                // })   
                // getCurrentPosition()
                
                // timeStr = '0';
            // } 
            await setCurrentBackTaskTime(timeStr);
            
            // IMPORTANT:  You must signal to the OS that your task is complete.
            BackgroundFetch.finish(taskId);
        }

        // Timeout callback is executed when your Task has exceeded its allowed running-time.
        // You must stop what you're doing immediately BackgroundFetch.finish(taskId)
        const onTimeout = async (taskId) => {
            console.warn('[BackgroundFetch] TIMEOUT task: ', taskId);
            BackgroundFetch.finish(taskId);
        }

        // Initialize BackgroundFetch only once when component mounts.
        let status = await BackgroundFetch.configure({
            minimumFetchInterval: 15, 
            enableHeadless: true,
            stopOnTerminate: false,
            startOnBoot: true,

        }, onEvent, onTimeout);

        console.log('[BackgroundFetch] configure status: ', status);

    }

    const getCurrentPosition = async () => {
       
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

        AmapGeolocation.Geolocation.getCurrentPosition( async ({ coords, location }) => {
            console.log('获取到当前定位');
            console.log(coords);
            console.log(location);
            
            PostAxios('http://172.16.17.44:9528/test', {
                'longitude': location.longitude,
                'latitude': location.latitude,
                'address': location.address || '定位之后调用',
            });   
        });
    }

    const onTakePhoto = async () => {
        if (Platform.OS === 'android') {
            // 申请相机权限
            try {
                const granted = await PermissionsAndroid.request(
                  PermissionsAndroid.PERMISSIONS.CAMERA,
                  {
                    title: "申请相机权限",
                    message:
                      "App想要访问您的相机以便于可以进行会议签到拍照上传",
                    // buttonNeutral: "稍后询问我",
                    buttonNegative: "取消",
                    buttonPositive: "运行"
                  }
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                  console.log("You can use the camera");
                  onCameraPhoto();
                } else {
                  console.log("Camera permission denied");
                }
              } catch (err) {
                console.warn(err);
              }
        } else {
            onCameraPhoto();
        }
    }

    const onCameraPhoto = () => {
        
        ImagePicker.openCamera({
            mediaType: 'photo',
        }).then(image => {
            let fileUri = image.path
            let fileType = image.mime
            let fileName = image.filename
   
        // launchCamera({
        //     mediaType: 'photo',
        //     saveToPhotos: false,
         
        // }).then(res => {
        //     let assets = res.assets || []
        //     let image = assets[0]
        //     console.log(image);
        //     let fileUri = image.uri
        //     let fileType = image.type
        //     let fileName = image.fileName

            const options = {
                scale: 1,
                quality: 80,
                // filename: 'test',
                saveFormat: ImageFormat.jpg,
                maxSize: 1000,
                backgroundImage: {
                    src: fileUri,
                },
                watermarkTexts: [
                    {
                        text:`${moment().format('llll')}\n${route.params.paramsData.signAddress}\n${`被测单位: ${route.params.itemData.evaluatedUnitName}`}`,
                        // text: 'test',
                        positionOptions: {
                            position: Position.bottomCenter,
                        },
                        style: {
                            color: '#FF6A08',
                            // fontName: 'Arial',
                            fontSize: Platform.OS === 'ios' ? 40 : 10,
                            // underline: true,
                            bold: true,
                            italic: true,
                            shadowStyle: Platform.OS === 'android' ? {
                                dx: 10.5,
                                dy: 20.8,
                                radius: 20.9,
                                color: '#FF6A08AA',
                            } : null,
                            textBackgroundStyle: {
                                type: TextBackgroundType.none,
                                paddingX: 10,
                                paddingY: 10,
                                color: 'transparent' // '#0f0A' ,
                            }
                        },
                    },
                ],
            };
            ImageMarker.markText(options).then((res) => {
                console.log(res);
                const fileUrl =  Platform.OS === 'android' ? `file://${res}` : res
                setImageSource({uri: fileUrl, type: fileType, name: fileName});
            
            }).catch((err) => {
                console.log(err);
            });
        });
    };

    const onDeleteImage = () => {
        setImageSource('')
    }

    const onShowImage = () => {
        if (imageSource) {
            setIsShowModal(true)
        }
    }

    const renderInfo = () => {
        const typeIndex = route.params.typeIndex
        let signInType = ''
        if (typeIndex === 0) {
            signInType = '首次会议'
        } else if (typeIndex === 1) {
            signInType = '实施签到'
        } else if (typeIndex === 2) {
            signInType = '末次会议'
        }
        return (
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    签到信息
                </Text>
                {renderRow('签到类型', signInType)}
                {renderRow('签到时间', moment().format('yyyy-MM-DD HH:mm'))}
                {renderRow('签到地点', route.params.paramsData.signAddress)}
            </View>
        );
    };

    const renderRow = (title, value) => {
        return (
            <View style={styles.rowContainer}>
                <Text style={styles.title}>
                    {title}
                </Text>
                <Text style={[styles.title, {flex: 1, marginLeft: 45}]}>
                    {value}
                </Text>
            </View>
        );
    };

    const renderRemarks = () => {
        return (
            <TextInput
                style={styles.remarks}
                multiline={true}
                placeholder={'签到备注'}
                placeholderTextColor={'#999'}
                value={remarks}
                onChangeText={text => setRemarks(text)}
                onSubmitEditing={() => Keyboard.dismiss()}
                returnKeyType="done" 
            />
        );
    };

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView>
                {renderInfo()}
                {renderRemarks()}
                <View style={{marginLeft: 10, flexDirection: 'row'}}>
                    <View>
                        <TouchableWithoutFeedback onPress={onShowImage}>
                            <View>
                                <Image source={imageSource || (route.params.typeIndex === 0 ? Images.signIn_example_01 : Images.signIn_example_02)} style={{width: 180, height: 120}} resizeMode={'contain'}/>

                                {
                                    imageSource ?
                                        <TouchableOpacity style={styles.closeContainer}
                                                          hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
                                                          onPress={onDeleteImage}
                                        >
                                            <Image source={Images.circle_close}/>
                                            {/*<Text style={{fontSize: 15, color: '#fff', fontWeight: 'bold'}}>X</Text>*/}
                                        </TouchableOpacity> : null
                                }

                            </View>
                        </TouchableWithoutFeedback>
                        <TouchableWithoutFeedback onPress={onTakePhoto}>
                            <View style={{backgroundColor: '#007AFF', justifyContent: 'center', alignItems: 'center',
                                borderBottomLeftRadius: 8, borderBottomRightRadius: 8, paddingVertical: 10,
                            }}>
                                <Text style={{color: '#fff', fontSize: 16}}>
                                    {imageSource ? '重新拍摄' : '拍摄'}
                                </Text>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>

                    <View style={{flex: 1}}/>
                </View>
                <Text style={{fontSize: 16, fontWeight: 'bold', color: '#FB3930', marginLeft: 10, marginTop: 12}}>
                    {`1、需测评师本人手持工牌在被测单位的地标建筑物前拍照。\n2、如为启动会和末次会签到，照片需包含参会全体人员。`}
                </Text>
            </ScrollView>
            <TouchableOpacity onPress={onSignIn}>
                <View style={{marginVertical: 20, marginHorizontal: 10, height: 45, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        提交
                    </Text>
                </View>
            </TouchableOpacity>

            <ImageView
                images={[imageSource]}
                imageIndex={0}
                visible={isShowModal}
                onRequestClose={() => setIsShowModal(false)}
            />
            {/* <AppBottomView/> */}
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
        marginTop: 15,
    },

    title: {
        fontSize: 14,
        color: '#666',
    },

    remarks: {
        padding: 15,
        paddingTop: 15,
        margin: 10,
        height: 150,
        borderRadius: 4,
        backgroundColor: '#fff',
        color: '#333',
        fontSize: 16,
        textAlignVertical: 'top',
    },

    closeContainer: {
        position: 'absolute',
        // backgroundColor: '#FF6A08',
        // borderRadius: 10,
        // width: 20,
        // height: 20,
        right: -5,
        top: 0,
        // justifyContent: 'center',
        // alignItems: 'center',
    },
});
export default SignInDetailView;
