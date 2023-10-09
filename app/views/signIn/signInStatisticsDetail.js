
import { useNavigation, useRoute } from "@react-navigation/native"
import React, { useEffect, useState } from "react"
import { ScrollView, View, Text, StyleSheet, TouchableWithoutFeedback } from "react-native"
import { APP_ID, ApiPath, GetAxios, IMAGE_BASE_URL } from "../../api/api"
import FastImage from 'react-native-fast-image'
import ImageView from "react-native-image-viewing";
import { getToken } from "../../storage"
import AppBottomView from "../../components/appBottomView"

const SignInStatisticsDetail = () => {

    const navigation = useNavigation()
    const route = useRoute()

    const [itemData, setItemData] = useState({})
    const [isShowModal, setIsShowModal] = useState(false);

    const [headers, setHeaders] = useState({});


    useEffect(() => {
        navigation.setOptions({
            title: '签到详情'
        })
    }, [navigation])
    

    useEffect(() => {
        // getAuthToken()
        fetchData()
    }, [])

    const getAuthToken = async () => {
        let token = await getToken()
        let newHeaders = {
            Authorization:  `Bearer ${token || ''}`,
            'app-id': APP_ID,
            deviceType: 'app'
        }
        setHeaders(newHeaders);
    }

    const fetchData = async () => {
        await getAuthToken()
        const res = await GetAxios(ApiPath.queryClockDetail, {
            id: route.params.id 
        })
        if (res.code === 200) {
            let data = res.data || {}
            setItemData(data)
        }
    }

    const renderInfo = () => {
        
        //  签到类型(0-现场测评，1-首次会议，2-末次会议)
        let signType = itemData.signType || ''
        let signTypeName = ''
        if (signType == 1) {
            signTypeName = '首次签到'
        } else if (signType == 0) {
            signTypeName = '实施签到'
        } else if (signType == 2) {
            signTypeName = '末次签到'
        }
          
        return (
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    签到信息
                </Text>
                {renderRow('签到人员', itemData.creatorName || '')}
                {renderRow('签到类型', signTypeName)}
                {renderRow('签到时间', itemData.creationTime || '')}
                {renderRow('签到地点', itemData.signAddress || '')}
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
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    签到备注
                </Text>
                <Text style={{fontSize: 14, color: '#333', marginTop: 10, lineHeight: 20}}>
                    {itemData.signRemark || ''}
                </Text>
            </View>
        )
    }

    const renderImages = () => {

        return (
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    签到图片
                </Text>
                <TouchableWithoutFeedback onPress={async () => {
                    await getAuthToken()
                    setIsShowModal(true)
                }}>
                    <FastImage style={{borderRadius: 4, width: 100, height: 100, marginTop: 10, backgroundColor: '#f5f5f5'}}
                        source={{
                            uri: `${IMAGE_BASE_URL}?id=${itemData.signPhoto}`,
                            headers: headers,
                            priority: FastImage.priority.normal,
                        }}
                        resizeMode={FastImage.resizeMode.contain}
                    />
                </TouchableWithoutFeedback>
            </View>
        )
    }


    return (
        <View style={{flex: 1}}>
            <ScrollView>
                {renderInfo()}
                {renderRemarks()}
                {renderImages()}
            </ScrollView>
            {
                isShowModal ? <ImageView
                    images={[{uri: `${IMAGE_BASE_URL}?id=${itemData.signPhoto}`, headers: headers}]}
                    imageIndex={0}
                    visible={isShowModal}
                    onRequestClose={() => setIsShowModal(false)}
                /> : null
            }
            
            {/* <AppBottomView/> */}
        </View>
    )
}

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
})

export default SignInStatisticsDetail