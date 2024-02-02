
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image, Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Images } from '../../constants/Images';
import ImagePicker from 'react-native-image-crop-picker';
import Toast from '../../components/toast/Toast';
import _ from 'lodash';
import ImageView from 'react-native-image-viewing';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {launchImageLibrary} from 'react-native-image-picker';
import { ApiPath, GetAxios, PostAxios, UploadFile } from '../../api/api';
import { getUserInfo } from '../../storage';

const FeedbackAddView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈',
             headerRight: () => <View style={{marginRight: 12}}>
                <TouchableOpacity onPress={() => {
                    navigation.navigate('GP_feedbackListView');
                }}>
                    <Text style={{fontSize: 16, color: '#666'}}>反馈记录</Text>
                </TouchableOpacity>
            </View>,
        });
    }, [navigation]);
    const route = useRoute();

    const insets = useSafeAreaInsets();

    const [textCount, setTextCount] = useState(0);
    const [content, setContent] = useState('');

    const maxImagesCount = 4;

    const [images, setImages] = useState(['']);

    const [isShowModal, setIsShowModal] = useState(false);

    const [imageSource, setImageSource] = useState([]);

    const [showImageIndex, setShowImageIndex] = useState(0);

    const [contact, setContact] = useState('');

    useEffect(() => {
        fetchData()
    }, [])

    // const getLocal = async () => {
    //     let userInfo = await getUserInfo()
    // }

    const fetchData = async () => {
        const res = await GetAxios(ApiPath.getCurrentUserInfo);

        if (res.code === 200) {
            let data = res.data
            setContact(data.mobile || '')
        }
    }

    const onAddImage = async () => {
        if (images.length === maxImagesCount + 1) {
            Toast.show(`最多上传${maxImagesCount}张`);
            return;
        }
    //    const res = await ImagePicker.openPicker({
    //         multiple: true,
    //         maxFiles: maxImagesCount - (images.length - 1),
    //         mediaType: 'photo',
    //     });
        
        const res = await launchImageLibrary({
            mediaType: 'photo',
            selectionLimit: maxImagesCount - (images.length - 1),
        })
        console.log(res)
        let assets = res.assets || []
        let pathArr = [];
        assets.forEach(e => pathArr.push({uri: e.uri, type: e.type, name: e.fileName}));

        let newArr = images;
        newArr = newArr.concat(pathArr);
        console.log(newArr);
        if (newArr.length > 4) {
            newArr = newArr.slice(-5)
        }
        setImages(newArr);
    };


    const onDeleteImage = (i) => {
        let newArr = _.cloneDeep(images);
        console.log(newArr);
        newArr.splice(i, 1);
        console.log(newArr);
        setImages(newArr);
    };

    const onShowModal = (i) => {
        // let newImageSource = [];
        // let newArr = _.cloneDeep(images);
        // newArr.splice(0, 1);
        // newArr.forEach(e => newImageSource.push({uri: e}));

        // let showIndex = i;
        // console.log(newImageSource.length);
        // console.log(showIndex);
        // setImageSource(newImageSource);
        // setShowImageIndex(showIndex);
        // setIsShowModal(true);
    };


    const onSure = () => {
        if (!content) {
            Toast.show('请输入问题描述')
            return
        }
        if (content.length < 10) {
            Toast.show('问题描述至少10个字')
            return
        }

        Alert.alert(
            '提示',
            '确认提交吗？',
            [
              {text: '取消', onPress: () => console.log('Cancel Pressed'), style: 'cancel'},
              {text: '确认', onPress: async () => {
                let problemImages = []
                if (images.length > 1) {
                    // 上传图片
                    Toast.showLoading('正在上传图片...')
                    for (let index = 1; index < images.length; index++) {
                        const element = images[index];
                        try {
                            const res = await UploadFile(element);
                            // Toast.hide()
                            if (res.code === 200) {
                                const fileId = res.msg
                                problemImages.push(fileId)
                            } else {
                                Toast.show('图片上传失败')
                            }
                        } catch (error) {
                            console.log(error)
                            Toast.show('服务端异常')
                        }
                    }
                }  
                console.log(problemImages)
                // Toast.hide()
                Toast.showOnlyLoading()
                try {
                    const res = await PostAxios(ApiPath.saveProblemFeedback, {
                        content: content,
                        problemImage: problemImages.join(','),
                        contact: contact,
                        type: 0,
                    })
                    if (res.code === 200) {
                        Toast.show('反馈成功')
                        setImages([''])
                        setImageSource([])
                        setShowImageIndex(0)
                        setContent('')
                        setContact('')
                    } else {
                        Toast.show(res.msg)
                    }
                } catch (error) {
                    Toast.show('服务端异常')
                }
              }},
            ]
          )
    }


    // if (route.params.typeIndex === 0) {
        return (
            <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
                <ScrollView>
                    <Text style={styles.title}>
                        {'问题类型：功能异常'}
                    </Text>
                    <View style={styles.container}>
                        <Text style={[styles.title, {marginLeft: 0, marginTop: 0}]}>
                            {'问题描述'}
                        </Text>
                        <TextInput
                            multiline={true}
                            style={styles.input}
                            placeholder={'请填写10个字以上的问题描述，以便我们提供更好的服务。'}
                            placeholderTextColor={'#999'}
                            value={content}
                            onChangeText={text => {
                                setContent(text);
                                setTextCount(text.length);
                            }}
                            maxLength={200}
                        />
                        <Text style={styles.count}>
                            {`${textCount}/200`}
                        </Text>
                    </View>

                    <View style={styles.container}>
                        <Text style={[styles.title, {marginLeft: 0, marginTop: 0}]}>
                            {'上传凭证（提供问题截图）'}
                        </Text>
                        <View style={styles.imageContainer}>
                            {
                                images.map((image, i) => {
                                    if (i === 0) {
                                        return (
                                            <TouchableWithoutFeedback onPress={onAddImage} key={i}>
                                                <View style={[styles.image, { justifyContent: 'center', alignItems: 'center'}]}>
                                                    <Image source={Images.addPicture}/>
                                                    <Text style={{fontSize: 12, color: '#999', marginTop: 8, textAlign: 'center'}}>
                                                        {`上传凭证\n（最多${maxImagesCount}张）`}
                                                    </Text>
                                                </View>
                                            </TouchableWithoutFeedback>
                                        );
                                    }

                                    return (
                                        <TouchableWithoutFeedback key={i} onPress={() => onShowModal(i)}>
                                            <View>
                                                <Image style={styles.image} source={{uri: image.uri}}/>
                                                <TouchableOpacity style={styles.closeContainer}
                                                                  hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}
                                                                  onPress={() => onDeleteImage(i)}
                                                >
                                                    <Image source={Images.circle_close}/>
                                                </TouchableOpacity>
                                            </View>
                                        </TouchableWithoutFeedback>
                                    );
                                })
                            }
                        </View>
                    </View>

                    <View style={styles.container}>
                        <Text style={[styles.title, {marginLeft: 0, marginTop: 0, marginBottom: 0}]}>
                            {'联系电话'}
                        </Text>   
                        <TextInput
                            style={[styles.input, {height: 40, paddingBottom: 0, borderBottomColor: '#F0F0F0', borderBottomWidth: 1}]}
                            placeholder={'选填，请填写您的手机号码'}
                            placeholderTextColor={'#999'}
                            value={contact}
                            keyboardType='number-pad'
                            onChangeText={text => {
                                setContact(text);
                            }}
                            maxLength={11}
                            editable={false}
                        />
                        {/* <Text style={{color: '#777777', fontSize: 13, marginTop: 8}}>
                            如果您选择填写联系方式，该信息将同步至开发者
                        </Text> */}
                    </View>
                </ScrollView>

                <TouchableOpacity onPress={onSure}>
                    <View style={{marginVertical: 20, marginHorizontal: 10, height: 50, backgroundColor: '#1E67A7',
                        justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                    }}>
                        <Text style={{color: '#fff', fontSize: 18}}>
                            提交
                        </Text>
                    </View>
                </TouchableOpacity>

                <ImageView
                    images={imageSource}
                    imageIndex={showImageIndex}
                    keyExtractor={(item, index) => index.toString()}
                    visible={isShowModal}
                    onRequestClose={() => setIsShowModal(false)}
                    FooterComponent={({imageIndex}) => (
                        <View style={{ paddingBottom: insets.bottom + 10, alignItems: 'center', justifyContent: 'center'}}>
                            <View style={{backgroundColor: '#00000077', borderRadius: 3, paddingHorizontal: 5, paddingVertical: 3}}>
                                <Text style={{fontSize: 16, color: '#fff'}}>
                                    {`${imageIndex}/${imageSource.length}`}
                                </Text>
                            </View>
                        </View>
                    )}
                />
            </View>
        );
    // }

    // return (
    //     <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
    //         <ScrollView>
    //             <Text style={styles.title}>
    //                 {'产品建议'}
    //             </Text>
    //             <View style={styles.container}>
    //                 {/*<Text style={[styles.title, {marginLeft: 0, marginTop: 0}]}>*/}
    //                 {/*    {'问题描述'}*/}
    //                 {/*</Text>*/}
    //                 <TextInput
    //                     multiline={true}
    //                     style={styles.input}
    //                     placeholder={'请输入您的建议和意见'}
    //                     placeholderTextColor={'#999'}
    //                     value={content}
    //                     onChangeText={text => {
    //                         setContent(text);
    //                     }}
    //                 />
    //             </View>
    //         </ScrollView>

    //         <TouchableOpacity>
    //             <View style={{marginVertical: 20, marginHorizontal: 10, height: 45, backgroundColor: '#1E67A7',
    //                 justifyContent: 'center', alignItems: 'center', borderRadius: 8,
    //             }}>
    //                 <Text style={{color: '#fff', fontSize: 18}}>
    //                     提交
    //                 </Text>
    //             </View>
    //         </TouchableOpacity>
    //     </View>
    // );

};

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        color: '#333',
        marginTop: 15,
        marginBottom: 10,
        marginLeft: 10,
    },

    container: {
        backgroundColor: '#fff',
        padding: 10,
        marginBottom: 10,
    },

    input: {
        color: '#666',
        fontSize: 16,
        paddingBottom: 30,
        height: 180,
        textAlignVertical: 'top'
    },
    count: {
        position: 'absolute',
        right: 10,
        bottom: 15,
        color: '#999',
        fontSize: 14,
    },
    imageContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 5,
        paddingHorizontal: 10,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 5,
        backgroundColor: '#F5F5F5',
        marginRight: 12,
        marginTop: 5,
        marginBottom: 5,
    },

    closeContainer: {
        position: 'absolute',
        right: 5,
        top: 0,
    },
});

export default FeedbackAddView;
