
import React, { useEffect, useState } from 'react';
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
import { faceVerifyWithCertifyId, getMetaInfo } from '../../../AliyunTools';
import { ApiPath, PostAxios } from '../../api/api';
import Toast from '../../components/toast/Toast';
import Modal from 'react-native-modal';
import { Images } from '../../constants/Images';
import { setToken } from "../../storage";

const FaceAuthView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '实人认证',
        });
    }, [navigation]);

    const [certName, setCertName] = useState('');
    const [certNo, setCertNo] = useState('');
    const [isShowModal, setIsShowModal] = useState(false);
    const [isAuthSuccess, setIsAuthSuccess] = useState(false);



    const onFaceAuth = async () => {

        if (!certName) {
            Toast.show('请输入真实姓名');
            return;
        }
        if (!certNo) {
            Toast.show('请输入身份证号');
            return;
        }
        const _IDRe18 = /^(1[1-5]|2[1-3]|3[1-7]|4[1-6]|5[0-4]|6[1-5]|71|8[1-2])\d{4}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}([0-9]|X)$/;
        const _IDre15 = /^(1[1-5]|2[1-3]|3[1-7]|4[1-6]|5[0-4]|6[1-5]|71|8[1-2])\d{4}\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}$/;

        if ( _IDRe18.test(certNo) || _IDre15.test(certNo) ) {

        } else {
            Toast.show('身份证格式不正确');
            return;
        }

        const metaInfo = await getMetaInfo();
        console.log(metaInfo);

        // authSuccess();
        // return;

        try {
            Toast.showOnlyLoading();
            const res = await PostAxios(ApiPath.verifyFace, {
                certName: certName,
                certNo: certNo,
                metaInfo: typeof metaInfo === 'string' ? metaInfo : JSON.stringify(metaInfo),
            });
            Toast.hide();
            const body = res.msg.body || {};

            if (body.code === '200') {
                const resultObject = body.resultObject || {};
                const certifyId = resultObject.certifyId;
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
                if (authRes.code === 1000) {
                    authSuccess();
                } else if (authRes.code === 2006) {
                    Toast.showLoading('',{showText: false, showLoading: true});
                    const getVerifyInfo = await PostAxios(ApiPath.getVerifyInfo, {certifyId: certifyId});
                    Toast.hide();
                    const body1 = getVerifyInfo.msg.body || {};
                    if (body1.code === '200') {
                        const resultObject1 = body1.resultObject || {};
                        console.log(resultObject1);
                        if (resultObject1.passed === 'F') {
                            authSuccess();
                        } else {
                            Toast.showFail(authRes.title || '认证失败');
                        }
                    }
                } else {
                    Toast.showFail(authRes.title || '认证失败');
                }
            } else {
                // Toast.showFail(body.message || '认证失败');
                // Toast.showFail('姓名和身份证号不匹配');
                setIsAuthSuccess(false);
                setIsShowModal(true);
            }
        } catch (e) {
            Toast.hide();
            Toast.show('网络异常');
        }

    };

    const authSuccess = async () => {
        await setToken('token');
        // Toast.showSuccess('认证成功');
        setIsAuthSuccess(true);
        setIsShowModal(true);
        setTimeout(() => {
            setIsShowModal(false);
            navigation.reset({
                index: 0,
                routes: [{ name: 'GP_tabBar' }],
            });
        }, 1500);
    };

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView>
                <View style={styles.formContainer}>
                    <View style={styles.formRow}>
                        <Text style={styles.title}>
                            姓名
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder={'请输入真实姓名'}
                            placeholderTextColor={'#999'}
                            value={certName}
                            onChangeText={text => setCertName(text)}
                        />
                    </View>
                    <View style={styles.formRow}>
                        <Text style={styles.title}>
                            身份证号
                        </Text>
                        <TextInput
                            style={styles.input}
                            placeholder={'请输入身份证号'}
                            placeholderTextColor={'#999'}
                            maxLength={18}
                            value={certNo}
                            onChangeText={text => setCertNo(text)}
                        />
                    </View>
                </View>
            </ScrollView>

            <TouchableOpacity onPress={onFaceAuth}>
                <View style={{marginVertical: 20, marginHorizontal: 25, height: 50, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        提交
                    </Text>
                </View>
            </TouchableOpacity>
            <Modal
                isVisible={isShowModal}
                style={{marginHorizontal: 58}}
                animationIn={'bounceIn'}
                // onBackdropPress={() => setIsShowModal(false)}
            >
                <View style={styles.modalContainer}>
                    {
                        isAuthSuccess ?
                            <>
                                <Image source={Images.auth_success} />
                                <Text style={[styles.modalSubtitle, {fontSize: 18, marginTop: 0, marginBottom: 30}]}>
                                    恭喜您认证成功
                                </Text>
                            </> :
                            <>
                                <Image source={Images.info_icon} />
                                <Text style={styles.modalTitle}>
                                    实名认证失败
                                </Text>
                                <Text style={styles.modalSubtitle}>
                                    与备案身份信息不一致，请重新验证
                                </Text>
                                <View style={styles.modalLine}/>
                                <TouchableWithoutFeedback onPress={() => setIsShowModal(false)}>
                                    <View style={styles.modalBtnContainer}>
                                        <Text style={styles.modalBtnTitle}>
                                            确定
                                        </Text>
                                    </View>
                                </TouchableWithoutFeedback>
                            </>
                    }

                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        backgroundColor: '#fff',
        borderRadius: 4,
        marginTop: 20,
        marginHorizontal: 25,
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

    modalContainer: {
        backgroundColor: '#fff',
        borderRadius: 8,
        alignItems: 'center',
        paddingTop: 20,
    },
    modalTitle: {
        color: '#FF6A08',
        fontSize: 22,
        marginTop: 30,
        marginBottom: 20,
    },
    modalSubtitle: {
        color: '#333333',
        fontSize: 14,
    },
    modalLine: {
        width: '100%',
        backgroundColor: '#CCCCCC',
        marginTop: 30,
        height: 1,
    },
    modalBtnContainer: {
        width: '100%',
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBtnTitle: {
        fontSize: 16,
        color: '#007AFF',
    },
});

export default FaceAuthView;
