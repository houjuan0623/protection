
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Images } from "../../constants/Images";
import { APP_ID, ApiPath, GetAxios, IMAGE_BASE_URL } from "../../api/api";
import { getToken } from "../../storage";

const FeedbackDetailView = () => {
    const route = useRoute();
    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈详情',
        });
    }, [navigation]);

    const [item, setItem] = useState({})

    const [headers, setHeaders] = useState({});

    const [images, setImages] = useState([])

    useEffect(() => {
        loadData()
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
    
    const loadData = async () => {
        await getAuthToken()
        const res = await GetAxios(ApiPath.problemDetail, {
            id: route.params.id 
        })

        let item = res.data || {}
        setItem(item)

        let problemImage = item.problemImage || ''
        if (problemImage) {
            let arr = problemImage.split(',')
            let images = []
            arr.forEach(element => {
                images.push(`${IMAGE_BASE_URL}?id=${element}`)
            });
            console.log(images)
            setImages(images)
        }
    }

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView contentContainerStyle={{paddingHorizontal: 10}}>
                <Text style={styles.title}>
                    问题内容
                </Text>
                <View style={styles.container}>
                    <Text style={styles.subTitle}>
                        问题描述
                    </Text>
                    <Text style={styles.text}>
                        {item.content || ''}
                    </Text>
                    {item.contact ?
                        <View style={{marginTop: 10}}>
                            <Text style={styles.subTitle}>
                                联系电话
                            </Text>
                            <Text style={styles.text}>
                                {item.contact || ''}
                            </Text>
                        </View> : null
                    }
                    <View style={styles.imageContainer}>
                        {
                            images.map((item, index) => {
                                return (
                                    <Image
                                        key={index}
                                        source={{uri: item, headers: headers}}
                                        style={styles.image}
                                    />
                                )
                            })
                        }
                    </View>

                </View>

                {
                    item.status === 1 ?
                    <View>
                        <Text style={styles.title}>
                            客服回复
                        </Text>
                        <View style={styles.container}>
                            <Text style={styles.text}>
                                {item.reply || ''}
                            </Text>
                        </View>
                    </View> : null
                }
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 16,
        color: '#333333',
        marginTop: 15,
        marginBottom: 10,
    },
    container: {
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 12,
        borderRadius: 5
    },
    subTitle: {
        fontSize: 14,
        color: '#999',
        marginBottom: 10
    },
    text: {
        fontSize: 14,
        color: '#333333'
    },

    imageContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },

    image: {
        width: 100,
        height: 100,
        borderRadius: 5,
        backgroundColor: '#F5F5F5',
        marginRight: 12,
        marginTop: 12,
    }
})

export default FeedbackDetailView
