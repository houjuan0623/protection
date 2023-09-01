
import React, { useEffect, useState } from 'react';
import {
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

const FeedbackAddView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈',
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


    const onAddImage = async () => {
        if (images.length === maxImagesCount + 1) {
            Toast.show(`最多上传${maxImagesCount}张`);
            return;
        }
       const res = await ImagePicker.openPicker({
            multiple: true,
            maxFiles: maxImagesCount - (images.length - 1),
            mediaType: 'photo',
        });

        let pathArr = [];
        res.forEach(e => pathArr.push(e.path));

        let newArr = images;
        newArr = newArr.concat(pathArr);
        console.log(newArr);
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
        let newImageSource = [];
        let newArr = _.cloneDeep(images);
        newArr.splice(0, 1);
        newArr.forEach(e => newImageSource.push({uri: Platform.OS === 'android' ? `file://${e}` : e}));

        let showIndex = i - 1;
        console.log(newImageSource);
        console.log(showIndex);
        setImageSource(newImageSource);
        setShowImageIndex(showIndex);
        setIsShowModal(true);
    };


    if (route.params.typeIndex === 0) {
        return (
            <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
                <ScrollView>
                    <Text style={styles.title}>
                        {'功能异常'}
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
                                images.map((uri, i) => {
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
                                                <Image style={styles.image} source={{uri: Platform.OS === 'android' ? `file://${uri}` : uri}}/>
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
                </ScrollView>

                <TouchableOpacity>
                    <View style={{marginVertical: 20, marginHorizontal: 10, height: 45, backgroundColor: '#1E67A7',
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
    }

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView>
                <Text style={styles.title}>
                    {'产品建议'}
                </Text>
                <View style={styles.container}>
                    {/*<Text style={[styles.title, {marginLeft: 0, marginTop: 0}]}>*/}
                    {/*    {'问题描述'}*/}
                    {/*</Text>*/}
                    <TextInput
                        multiline={true}
                        style={styles.input}
                        placeholder={'请输入您的建议和意见'}
                        placeholderTextColor={'#999'}
                        value={content}
                        onChangeText={text => {
                            setContent(text);
                        }}
                    />
                </View>
            </ScrollView>

            <TouchableOpacity>
                <View style={{marginVertical: 20, marginHorizontal: 10, height: 45, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        提交
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    );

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
