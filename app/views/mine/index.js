import React, { useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { setToken } from "../../storage";



const MineView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '我的'
        })
    }, [navigation])

    const onLogout = async () => {
        await setToken('')
        navigation.reset({
            index: 0,
            routes: [{ name: 'GP_phoneLoginView' }]
        })
    }

    return (
        <View style={{flex: 1, backgroundColor: '#ffffff'}}>
            <ScrollView>

            </ScrollView>

            <TouchableOpacity onPress={onLogout}>
                <View style={{marginVertical: 20, marginHorizontal: 25, height: 50, backgroundColor: '#1E67A7',
                    justifyContent: 'center', alignItems: 'center', borderRadius: 8,
                }}>
                    <Text style={{color: '#fff', fontSize: 18}}>
                        退出登录
                    </Text>
                </View>
            </TouchableOpacity>

        </View>
    )
}

export default MineView;
