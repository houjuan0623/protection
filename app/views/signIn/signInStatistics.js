import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import { FlatList, StyleSheet, TouchableWithoutFeedback, View, Text, Image } from "react-native";
import { ApiPath, GetAxios } from "../../api/api";
import { Images } from "../../constants/Images";
import { MapView, Marker } from 'react-native-amap3d';
import AppBottomView from "../../components/appBottomView";
import Toast from "../../components/toast/Toast";

const SignInStatistics = (props) => {

    const navigation = useNavigation();

    const itemData = props.paramsData.itemData || {};

    const [data, setData] = useState([])
    const [signInNum, steSignInNum] = useState(0)

    const mapViewRef = useRef();

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async() => {
        Toast.showOnlyLoading()
        try {
            let res = await GetAxios(ApiPath.queryClockStatistics, {projectId: itemData.projectId})
            Toast.hide()
            if (res.code === 200) {
                let data = res.data || {}
                let arr = data.appCheckList || []
                setData(arr)
                steSignInNum(data.num || 0)
            }
        } catch (error) {
            Toast.hide()
        }
    }

    const onDetail = (item) => {
        navigation.navigate('GP_signInStatisticsDetail', {id: item.id})
    }

    renderMapView = () => {
        if (data.length === 0) {
            return null
        }
        let item = data[0] || {}
        let longLat = item.longLat || ''
        let arr = longLat.split(',')
        if (arr.length < 2) {
            return null
        }
        const myLocation = {longitude: parseFloat(arr[0]), latitude: parseFloat(arr[1])}
        console.log(myLocation)
        return (
            <View style={{marginTop: 10, height: 200}}>
                <MapView
                    ref={mapViewRef}
                    style={{position: 'absolute', left: 0, top: 0, bottom: 0, right: 0}}
                    // myLocationEnabled={true}
                    // myLocationButtonEnabled={true}
                    zoomControlsEnabled={false}
                    labelsEnabled={false}
                    // zoomGesturesEnabled={false}
                    // scrollGesturesEnabled={false}
                    // rotateGesturesEnabled={false}
                    // tiltGesturesEnabled={false}
                    initialCameraPosition={{
                        target: myLocation,
                        zoom: 15,
                    }}
                    onCameraIdle={() => {
                        // console.log('onCameraIdle');
                        // mapViewRef.current?.moveCamera({target: myLocation}, 100);
                    }}
                    onLoad={() => {
                        console.log('onLoad');
                        mapViewRef.current?.moveCamera({target: myLocation, zoom: 15});
                    }}
                    // onCameraMove={({ nativeEvent }) => console.log(nativeEvent)}
                    // onCameraIdle={({ nativeEvent }) => console.log(nativeEvent)}
                >
                    <Marker
                        position={myLocation}
                        icon={Images.mapView_local}
                     />
                </MapView>
            </View>
        )
    }

    renderHeader = () => {
        return (
            <View style={{paddingHorizontal: 10}}>
                {renderMapView()}
                <View style={{flexDirection: 'row', marginTop: 10}}>
                    <View style={{alignItems: 'center'}}>
                        <Text style={{fontSize: 22, color: '#007AFF'}}>
                            {`${signInNum}`}
                        </Text>
                        <Text style={{fontSize: 14, color: '#007AFF', marginTop: 5}}>
                            我的签到
                        </Text>
                    </View>
                </View>
                <View style={{height: 1, backgroundColor: '#E2E2E2', marginVertical: 10}}/>
            </View>
        )
    }

    renderEmpty = () => {
        return (
            <View style={{marginTop: 50, justifyContent: 'center', alignItems: 'center'}}>
                <Image source={Images.empty_nodata}/>
                <Text style={{marginTop: 38, fontSize: 16, color: '#333'}}>
                    暂无签到记录
                </Text>
            </View>
        )
    }
    
    renderItem = ({item}) => {
        let name = item.creatorName || ''
        if (name.length > 2) {
            name = name.substr(name.length-2)
        }

        //  签到类型(0-现场测评，1-首次会议，2-末次会议)
        let signType = item.signType || ''
        let signTypeName = ''
        if (signType == 1) {
            signTypeName = '首次签到'
        } else if (signType == 0) {
            signTypeName = '实施签到'
        } else if (signType == 2) {
            signTypeName = '末次签到'
        }

        return (
            <View style={{paddingHorizontal: 20, paddingBottom: 10}}>
                <TouchableWithoutFeedback onPress={() => onDetail(item)}>
                    <View style={{borderColor: '#E2E2E2', borderWidth: 1, borderRadius: 4, padding: 10}}>

                        <View style={{flexDirection: 'row'}}>
                            <View style={styles.avatarBg}>
                                <Text style={{fontSize: 12, color: '#fff'}}>
                                    {name}
                                </Text>
                            </View>
                            <View style={{justifyContent: 'space-between', marginLeft: 5}}>
                                <Text style={{fontSize: 14, color: '#333'}}>
                                    {item.creatorName || ''}
                                </Text>
                                <Text style={{fontSize: 12, color: '#999'}}>
                                    {item.creationTime || ''}
                                </Text>
                            </View>
                        </View> 

                        <View style={{height: 1, backgroundColor: '#E2E2E2', marginVertical: 10}}/>

                        <Text style={{fontSize: 12, color: '#999'}}>
                            签到类型
                        </Text>
                        <Text style={{fontSize: 12, color: '#333', marginTop: 10}}>
                            {signTypeName}
                        </Text>

                        <Text style={{fontSize: 12, color: '#999', marginTop: 10}}>
                            签到地点
                        </Text>
                        <Text style={{fontSize: 12, color: '#333', marginTop: 10}}>
                            {item.signAddress || ''}
                        </Text>
    
                    </View>
                </TouchableWithoutFeedback>
            </View>
            
        )
    }

    return (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
            <FlatList
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                data={data}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmpty}
            />
            {/* <AppBottomView/> */}
        </View>
    )
}

const styles = StyleSheet.create({
    avatarBg: {
        width: 32, 
        height: 32,
        borderRadius: 4, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#0D8BFF'
    }
})

export default SignInStatistics;