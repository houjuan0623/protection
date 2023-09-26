
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { FlatList, Image, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Images } from '../../constants/Images';
import { ApiPath, GetAxios } from '../../api/api';

const FeedbackListView = () => {
    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '问题反馈记录',
        });
    }, [navigation]);

    const [data, setData] = useState([]);

    const [page, setPage] = useState(1)

    const [refreshing, setRefreshing] = useState(false)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        const res = await GetAxios(ApiPath.appProblemListList, {
            current: page,
            size: 100
        })
        let data = res.data || []
        setData(data)
        
    }

    const onNavToDetail = (item) => {
        navigation.navigate('GP_feedbackDetailView', {
            id: item.id 
        });
    };

    const renderItem = ({item}) => {
        let problemName = '功能异常'
        return (
            <View style={{padding: 10, alignItems: 'center'}}>
                <View style={{height: 24, borderRadius: 12, paddingHorizontal: 8,
                    backgroundColor: '#CCCCCC', justifyContent: 'center', marginBottom: 12}}>
                    <Text style={{color: '#fff', fontSize: 12}}>
                        {item.creationTime || ''}
                    </Text>
                </View>
                <View style={{backgroundColor: '#fff', borderRadius: 4, paddingHorizontal: 10, width: '100%'}}>
                    <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 12}}>
                        <Text style={{color: '#333', fontSize: 16}}>
                            {`${problemName}问题`}
                        </Text>
                        {item.status === 1 ?
                            <View style={{marginLeft: 10, backgroundColor: '#CFE3F9', borderRadius: 3, padding: 3, borderWidth: 0.5, borderColor: '#007AFF'}}>
                                <Text style={{color: '#007AFF', fontSize: 11}}>
                                    {`${1}条回复`}
                                </Text>
                            </View> : null
                        }
                        
                    </View>
                    <Text style={{fontSize: 14, color: '#666', marginVertical: 12}}>
                        {item.content || ''}
                    </Text>
                    <View style={{height: 1, backgroundColor: '#F0F0F0'}}/>
                    <TouchableWithoutFeedback onPress={() => onNavToDetail(item)}>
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
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true)
                    setTimeout(() => {
                        setRefreshing(false)
                    }, 1000);
                    loadData()
                }}
            />
        </View>
    );
};

export default FeedbackListView;
