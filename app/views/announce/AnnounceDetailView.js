
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react"
import { View, Text, TouchableWithoutFeedback, Image, useWindowDimensions, FlatList, ActivityIndicator, Platform } from "react-native";
import WebView from "react-native-webview";

import { APP_ID, ApiPath, GetAxios, IMAGE_BASE_URL } from "../../api/api";
import { Images } from "../../constants/Images";
import ReactNativeModal from "react-native-modal";
import ReactNativeBlobUtil from "react-native-blob-util";
import FileViewer from 'react-native-file-viewer';
// import Spinner from 'react-native-loading-spinner-overlay';
import { getToken } from "../../storage";


const AnnounceDetailView = () => {

    const route = useRoute()

    const navigation = useNavigation()
    useEffect(() => {
        navigation.setOptions({
            title: '公告详情',
        })
    }, [navigation])

    const [item, setItem] = useState({})

    const [webviewHeight, setWebviewHeight] = useState(1);

    const dimensions = useWindowDimensions();

    const [isVisible, setIsVisible] = useState(false);

    const [spinner, setSpinner] = useState(false);
    
    const headersRef = useRef(1)

    useEffect(() => {
        getAuthToken()
        loadData()
    }, [])  

    const loadData = async () => {
        let id = route.params.id 
        const res = await GetAxios(ApiPath.noticeDetail, {id})
        setItem(res.data || {})
    }

    const INJECTEDJAVASCRIPT = `
        //这是缩放的
        const meta = document.createElement('meta');
        meta.setAttribute('content', 'initial-scale=0.5, maximum-scale=0.5, user-scalable=0');
        meta.setAttribute('name', 'viewport');
        document.getElementsByTagName('head')[0].appendChild(meta);
        //高度获取
        //let webHeight = document.body.getBoundingClientRect().height;
        let webHeight = document.body.scrollHeight;
        window.ReactNativeWebView.postMessage(webHeight);
    `;
    
    const onMessage = (msg) => {
        setWebviewHeight(parseInt(msg.nativeEvent.data))
    }
    
    const getAuthToken = async () => {
        let token = await getToken()
        let newHeaders = {
            Authorization: `Bearer ${token || ''}`,
            'app-id': APP_ID,
            deviceType: 'app'
        }
        headersRef.current = newHeaders
    }

    const onFileDownloadAndPreview = async (item) => {
        setSpinner(true)
        try {
            const path = `${ReactNativeBlobUtil.fs.dirs.DocumentDir}/${item.fileName}`
            const file = await ReactNativeBlobUtil.config({
                timeout: 10000,
                indicator: true,
                path,
                fileCache: true,
            }).fetch('GET', `${IMAGE_BASE_URL}?id=${item.id}`, headersRef.current);
            setSpinner(false)
            FileViewer.open(file.data, {
                showOpenWithDialog: true,
                showAppsSuggestions: true,
                onDismiss: () => {
                    console.log('FileViewer关闭')
                }
            }).then(res => {

            }).catch(e => {
                console.log('+++++')
                console.log(e)
            })
        } catch (error) {
            console.log('----')
            console.log(error)
            setSpinner(false)
        }
    }

    const renderItem = ({item, index}) => {
        let fileSize = item.fileSize 
        console.log(item)
        if (fileSize > 1024 * 1024) {
            fileSize = `${parseFloat(fileSize / (1024.0 * 1024.0)).toFixed(2)}MB`
        } else {
            fileSize = `${parseFloat(fileSize / 1024.0).toFixed(2)}KB`
        }
        return (
            <TouchableWithoutFeedback onPress={() => onFileDownloadAndPreview(item)}>
                <View style={{backgroundColor: '#f5f5f5', marginTop: 10, borderRadius: 5, padding: 15}}>
                    <Text style={{fontSize: 15, color: '#333', marginBottom: 12}}>
                        {`附件${index + 1}：${item.fileName || ''}`}
                    </Text>
                    <Text style={{fontSize: 12, color: '#999'}}>
                        {fileSize}
                    </Text>
                </View>
            </TouchableWithoutFeedback>
        )
    }

    return (
        <View style={{flex: 1, backgroundColor: '#fff', paddingHorizontal: 12 }}>
            <Text style={{fontSize: 15, color: '#333', marginVertical: 12}}>
                {item.title || ''}
            </Text>
            <View style={{flexDirection: 'row', justifyContent: 'space-between',alignItems: 'center'}}>
                <Text style={{color: '#999', fontSize: 13}}>
                    {item.publishTime || ''}
                </Text>
                {
                    (item.syAttach || []).length > 0 ?
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Image source={Images.attachment} style={{width: 18, height: 18}}/>
                        <Text style={{color: '#999', fontSize: 13, marginLeft: 2}}>
                            {(item.syAttach || []).length}
                        </Text>
                    </View> : null
                }
                
            </View>
            <View style={{height: 1, backgroundColor: '#eee', marginVertical: 10}}/>
            <WebView
                style={{flex: 1}}
                javaScriptEnabled={true}
                originWhitelist={['*']}
                source={{ html: `<style>*{color:#333; font-size: ${Platform.OS === 'ios' ? '32px' : '18px'}; line-height: ${Platform.OS === 'ios' ? '36px' : '22px'} !important;}</style>${item.content || ''}` }}
                injectedJavaScript={INJECTEDJAVASCRIPT}
                scalesPageToFit={false}
                onMessage={onMessage}
                // textZoom={100}
            />

            {
                (item.syAttach || []).length > 0 ?
                <TouchableWithoutFeedback onPress={() => {
                    setIsVisible(true)
                }}>
                    <View style={{paddingVertical: 12, borderBottomColor: '#eee', borderTopColor: '#eee', borderBottomWidth: 1, borderTopWidth: 1,
                        justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row'
                    }}>
                        <Text style={{fontSize: 16, color: '#333'}}>
                            {`附件（${(item.syAttach || []).length}）`}
                        </Text>
                        <Image source={Images.right_arrow}/>
                    </View>
                </TouchableWithoutFeedback> : null
            }

            <ReactNativeModal
                isVisible={isVisible}
                animationIn={'slideInUp'}
                animationOut={'slideOutDown'}
                style={{margin: 0, justifyContent: 'flex-end'}}
            >
                <View style={{backgroundColor: '#fff', height: 0.8 * dimensions.height, paddingHorizontal: 15}}>
                    
                    <View style={{paddingVertical: 12, borderBottomColor: '#eee', borderTopColor: '#eee', borderBottomWidth: 1, borderTopWidth: 1,
                        justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row'
                    }}>
                        <Text style={{fontSize: 16, color: '#333'}}>
                            {`附件（${(item.syAttach || []).length}）`}
                        </Text>
                        <TouchableWithoutFeedback onPress={() => {
                            setIsVisible(false)
                        }}>
                            <Image source={Images.close_black}/>
                        </TouchableWithoutFeedback>
                    </View>
                    <FlatList
                        keyExtractor={(item, index) => index.toString()}
                        data={item.syAttach || []}
                        renderItem={renderItem}
                    />
                    {
                        spinner ?
                        <ActivityIndicator
                            size={'large'}
                            style={{position: 'absolute', left: 0, right: 0, bottom: 0, top: 0, justifyContent: 'center', alignItems: 'center'}}
                        /> : null
                    }
                    
                </View>
            </ReactNativeModal>
        </View>
    )
}

export default AnnounceDetailView;