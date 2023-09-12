


import React, { useEffect } from "react";
import { Button, Image, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Images } from "../../constants/Images";

const LoginErrorView  = () => {

    const navigation = useNavigation()


    useEffect(() => {
        navigation.setOptions({
            title: '',
            headerShadowVisible: false
        })
    }, [navigation])

    return (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
            <View style={{marginTop: 100, justifyContent: 'center', alignItems: 'center'}}>
                <Image source={Images.weiDengLu}/>
            </View>
            <Text style={{fontSize: 16, color: '#333', textAlign: 'center', marginTop: 30}}>
                登录失败
            </Text>
            <Text style={{marginTop: 20, fontSize: 14, color: '#666', marginHorizontal: 30, lineHeight: 22}}>
            当前手机号不在本平台用户列表中，请联系机构联络员进行核实。
            </Text>
            <TouchableOpacity onPress={() => {
                navigation.goBack()
            }}>
                <View style={{marginTop: 50, marginHorizontal: 25, height: 50, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        确定
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default LoginErrorView
