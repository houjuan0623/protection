
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Images } from "../../constants/Images";

const FeedbackDetailView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈详情',
        });
    }, [navigation]);

    const images = ['', '', '', '']

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView contentContainerStyle={{paddingHorizontal: 10}}>
                <Text style={styles.title}>
                    问题内容
                </Text>
                <View style={styles.container}>
                    <Text style={styles.text}>
                        xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                    </Text>
                    <View style={styles.imageContainer}>
                        {
                            images.map((item, index) => {
                                return (
                                    <Image
                                        key={index}
                                        source={{uri: ''}}
                                        style={styles.image}
                                    />
                                )
                            })
                        }
                    </View>

                </View>

                <Text style={styles.title}>
                    客服回复
                </Text>
                <View style={styles.container}>
                    <Text style={styles.text}>
                        xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                    </Text>
                </View>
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
