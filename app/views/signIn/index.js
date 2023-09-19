


import React, { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Image,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View, useWindowDimensions, Platform, DeviceEventEmitter,

} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Images } from '../../constants/Images';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { ApiPath, GetAxios, PostAxios } from '../../api/api';
import Toast from '../../components/toast/Toast';
import AppBottomView from '../../components/appBottomView';

const SignInListView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
            headerTitleStyle: {fontSize: Platform.OS === 'android' ? 16 : 17},
            // headerRight: () => <View style={{marginRight: 12}}>
            //     <TouchableOpacity>
            //         <Image source={Images.search}/>
            //     </TouchableOpacity>
            // </View>,
        });
    }, [navigation]);

    useEffect(() => {
        const emit = DeviceEventEmitter.addListener('refreshProjectList', () => {
            console.log('更新列表页面')
            fetchData()
        })
        return () => {
            emit.remove()
        }
    }, [])

    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [refreshing1, setRefreshing1] = useState(false);

    const layout = useWindowDimensions();
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: '0', title: '未完成' },
        { key: '1', title: '已完成' },
    ]);

    const [status, setStatus] = useState(1);

    useEffect(() => {
        fetchData();
    }, [status]);

    const fetchData = async () => {
        try {
            const res = await GetAxios(ApiPath.queryPersonProjectList, {
                status,
            });
            setRefreshing(false)
            setRefreshing1(false)
            if (res.code === 200) {
                if (status === 1) {
                    setData(res.data || []);
                } else if (status === 9) {
                    setData1(res.data || []);
                }
            } else {
                // Toast.show(res.msg);
            }
        } catch (e) {
            setRefreshing(false)
            setRefreshing1(false)
        }
    }

    const onSignIn = (dict) => {
        
        navigation.navigate('GP_signInTabbar', { // GP_signInView
           itemData: dict
        });
    };

    const onHandleIndexChange = (index) => {
        setIndex(index);
        if (index === 0) {
            setStatus(1)
            setRefreshing(true)
        } else if (index === 1) {
            setStatus(9)
            setRefreshing1(true)
        }
    };


    const renderItem = ({item}) => {
        return (
            <TouchableWithoutFeedback>
                <View style={styles.cellContainer}>
                    <Text style={styles.title}>
                        {item.projectName || ''}
                    </Text>
                    <Text style={[styles.subtitle, {marginVertical: 12}]}>
                        {`被测评单位名称：${item.evaluatedUnitName || ''}`}
                    </Text>
                    <Text style={styles.subtitle}>
                        {` 项目登记时间：${item.creationTime || ''}`}
                    </Text>
                    <View style={{height: 1, backgroundColor: '#F0F0F0', marginTop: 12}}/>

                    <TouchableWithoutFeedback onPress={() => onSignIn(item)}>
                        <View style={styles.bottomRow}>
                            <Text style={[styles.subtitle, {color: '#007AFF'}]}>
                                项目签到
                            </Text>
                            <Image source={Images.right_arrow}/>
                        </View>
                    </TouchableWithoutFeedback>

                </View>
            </TouchableWithoutFeedback>
        );
    };

    const renderItem1 = ({item}) => {
        return (
            <TouchableWithoutFeedback>
                <View style={styles.cellContainer}>
                    <Text style={styles.title}>
                        {item.projectName || ''}
                    </Text>
                    <Text style={[styles.subtitle, {marginVertical: 12}]}>
                        {`被测评单位名称：${item.evaluatedUnitName || ''}`}
                    </Text>
                    <Text style={styles.subtitle}>
                        {` 项目登记时间：${item.creationTime || ''}`}
                    </Text>
                    <View style={{height: 1, backgroundColor: '#F0F0F0', marginTop: 12}}/>

                </View>
            </TouchableWithoutFeedback>
        );
    };

    const renderEmpty = () => {
        return (
            <View style={{flex: 1, marginTop: 100, justifyContent: 'center', alignItems: 'center'}}>
                <Image source={Images.empty_nodata}/>
                <Text style={{marginTop: 38, fontSize: 16, color: '#333'}}>
                    暂无项目
                </Text>
                <Text style={{fontSize: 14, color: '#666', marginTop: 10}}>
                  当前账户没有进行中的项目！
                </Text>
            </View>
        )
    }

    return (
        <View style={{flex: 1, backgroundColor: '#F5F5F5'}}>
            <Text style={{marginLeft: 10, marginTop: 16, fontSize: 16, color: '#333', fontWeight: '500'}}>
              进行中项目列表
            </Text>
            <FlatList
                // styles={{height: '100%'}}
                keyExtractor={(item, i) => i.toString()}
                data={data}
                renderItem={renderItem}
                refreshing={refreshing}
                onRefresh={() => {
                    // setStatus(1)
                    setRefreshing(true)
                    setTimeout(() => {
                        setRefreshing(false)
                    }, 1000);
                    fetchData()
                }}
                ListEmptyComponent={() => renderEmpty()}
                // ListFooterComponent={() => <AppBottomView/>}
            />
            {/* <TabView
                onIndexChange={onHandleIndexChange}
                navigationState={{index, routes}}
                renderScene={SceneMap({
                    '0': () => <FlatList
                        keyExtractor={(item, i) => i.toString()}
                        data={data}
                        renderItem={renderItem}
                        refreshing={refreshing}
                        onRefresh={() => {
                            // setStatus(1)
                            setRefreshing(true)
                            fetchData()
                        }}
                        ListEmptyComponent={() => renderEmpty()}
                    />,
                    '1': () => <FlatList
                        keyExtractor={(item, i) => i.toString()}
                        data={data1}
                        renderItem={renderItem1}
                        refreshing={refreshing1}
                        onRefresh={() => {
                            // setStatus(9)
                            setRefreshing1(true)
                            fetchData()
                        }}
                        ListEmptyComponent={() => renderEmpty()}
                    />,
                })}
                initialLayout={{ width: layout.width }}
                renderTabBar={(props) =>
                    <TabBar
                        {...props}
                        style={{ backgroundColor: '#fff' }}
                        indicatorStyle={{ backgroundColor: '#1E67A7', height: 1.5 }}
                        inactiveColor={'#999'}
                        activeColor={'#1E67A7'}
                        renderLabel={({ route, focused, color }) => (
                            <Text style={{ color, margin: 0, fontSize: 16 }}>
                                {route.title}
                            </Text>
                        )}
                    />
               }
            /> */}
            <AppBottomView/>
        </View>
    );
};


const styles = StyleSheet.create({

    cellContainer: {
        backgroundColor: '#fff',
        borderRadius: 5,
        marginHorizontal: 10,
        marginTop: 10,
        paddingHorizontal: 10,
        paddingTop: 15,
    },
    title: {
        color: '#333',
        fontSize: 14
    },
    subtitle: {
        color: '#666',
        fontSize: 14,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 15,
    },
});

export default SignInListView;
