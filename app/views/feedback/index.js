import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Images } from '../../constants/Images';


const FeedbackView = () => {
    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
        });
    }, [navigation]);


    const onNavToList = () => {
        navigation.navigate('GP_feedbackListView');
    };

    const onItem = (index) => {
        navigation.navigate('GP_feedbackAddView', {
            typeIndex: index,
        });
    };

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <View style={styles.headerContainer}>
                <Text style={styles.title}>
                    按问题类型反馈
                </Text>

                <TouchableWithoutFeedback onPress={() => onItem(0)}>
                    <View style={styles.rowContainer}>
                        <View style={{flex: 1}}>
                            <Text style={styles.title}>
                                功能异常
                            </Text>
                            <Text style={styles.subtitle}>
                                页面出现白屏、无法打开、内容报错、卡顿、界面错
                                位等问题...
                            </Text>
                        </View>
                        <Image source={Images.right_arrow} style={{marginHorizontal: 10}}/>
                    </View>
                </TouchableWithoutFeedback>

                <TouchableWithoutFeedback onPress={() => onItem(1)}>
                    <View style={styles.rowContainer}>
                        <View style={{flex: 1}}>
                            <Text style={styles.title}>
                                产品建议
                            </Text>
                            <Text style={styles.subtitle}>
                                向监管单位反馈产品及服务相关优化建议
                            </Text>
                        </View>
                        <Image source={Images.right_arrow} style={{marginHorizontal: 10}}/>
                    </View>
                </TouchableWithoutFeedback>

                <View style={{alignItems: 'center'}}>
                    <TouchableWithoutFeedback hitSlop={{top: 10, bottom: 10}} onPress={onNavToList}>
                        <Text style={[styles.subtitle, { color: '#007AFF'}]}>
                            查看问题反馈记录
                        </Text>
                    </TouchableWithoutFeedback>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    title: {
        color: '#333',
        fontSize: 16,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 5,
        padding: 10,
        marginVertical: 10,
    },
    subtitle: {
        color: '#666',
        fontSize: 14,
        marginTop: 10,
        lineHeight: 20,
    },
});

export default FeedbackView;
