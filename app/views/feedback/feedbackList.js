
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { FlatList, Image, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Images } from '../../constants/Images';

const FeedbackListView = () => {
    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈记录',
        });
    }, [navigation]);

    const [data, setData] = useState(['', '', '', '', '']);


    const onNavToDetail = () => {
        navigation.navigate('GP_feedbackDetailView');
    };

    const renderItem = ({item}) => {
        return (
            <View style={{padding: 10, alignItems: 'center'}}>
                <View style={{height: 24, borderRadius: 12, paddingHorizontal: 8,
                    backgroundColor: '#CCCCCC', justifyContent: 'center', marginBottom: 12}}>
                    <Text style={{color: '#fff', fontSize: 12}}>
                        2023年07月18日   11：00
                    </Text>
                </View>
                <View style={{backgroundColor: '#fff', borderRadius: 4, paddingHorizontal: 10, width: '100%'}}>
                    <Text style={{color: '#333', fontSize: 16, marginTop: 12}}>
                        xxxxxxxxxx问题
                    </Text>
                    <Text style={{fontSize: 14, color: '#666', marginVertical: 12}}>
                        xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                    </Text>
                    <View style={{height: 1, backgroundColor: '#F0F0F0'}}/>
                    <TouchableWithoutFeedback onPress={onNavToDetail}>
                        <View style={{flexDirection: 'row', alignItems: 'center', paddingVertical: 12}}>
                            <Text style={{fontSize: 14, color: '#333', flex: 1}}>
                                查看详情
                            </Text>
                            <Image source={Images.right_arrow}/>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </View>
        );
    };

    return (
        <View style={{flex: 1, backgroundColor: '#F5F5F5'}}>
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
};

export default FeedbackListView;
