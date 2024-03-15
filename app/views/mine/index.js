import React, { useEffect, useState } from "react";
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View, RefreshControl } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getUserInfo, mergeUserInfo, setIsLogin, setToken } from "../../storage";
import { Images } from "../../constants/Images";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ApiPath, GetAxios } from "../../api/api";
import AppBottomView from "../../components/appBottomView";



const MineView = () => {

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '我的',
            headerShown: false,
        })
    }, [navigation])

    const edges = useSafeAreaInsets()

    const [meInfo, setMeInfo] = useState({})

    const [avatarName, setAvatarName] = useState('')

    const [mycompanyInfo, setMycompanyInfo] = useState({})
    
    const [certificateInfo, setCertificateInfo] = useState({});

    const [refreshing, setRefreshing] = useState(false)

    useEffect(() => {
        fetchCompanyInfo()
        getLocal()
        fetchData()

        fetchCertificateInfo()
    }, [])

    const getLocal = async () => {
        let userInfo = await getUserInfo()
        setMeInfo(userInfo)
        generateAvatarName(userInfo)
    }

    const fetchData = async () => {
        const res = await GetAxios(ApiPath.getCurrentUserInfo);

        if (res.code === 200) {
            let data = res.data
            await mergeUserInfo(data)
            getLocal()
        }
    }

    const fetchCompanyInfo = async () => {
        const res = await GetAxios(ApiPath.getMycompany);

        if (res.code === 200) {
            let data = res.data
            setMycompanyInfo(data)
        }
        
    }

    const fetchCertificateInfo = async () => {
        const res = await GetAxios(ApiPath.getCertificateInfo);
        if (res.code === 200) {
            let data = res.data
            setCertificateInfo(data)
        }
    }

    const generateAvatarName = (item) => {
        let name = item.name || ''
        if (name.length > 2) {
            name = name.substr(name.length-2)
        }
        setAvatarName(name)
    }

    const onLogout = async () => {
        await setIsLogin(false)
        navigation.reset({
            index: 0,
            routes: [{ name: 'GP_phoneLoginView' }]
        })
    }

    // '河南金盾信安检测评估中心有限公司'
    const renderInfo = () => {
    
        return (
            <View style={styles.infoContainer}>
                <Text style={styles.sectionTitle}>
                    个人信息
                </Text>
                {renderRow('所在单位', mycompanyInfo.name || '' )}
                {renderRow('姓名', meInfo.name || '')}
                {/* {renderRow('部门', meInfo.orgName || '')} */}
                {/* {renderRow('岗位', meInfo.jobName || '')} */}
                {/* {renderRow('测评师等级', '')} */}
                {renderRow('证书等级', certificateInfo.name || '')}
                {renderRow('证书编号', certificateInfo.id || '')}
                {renderRow('手机号码', meInfo.mobile || '')}
            </View>
        );
    };

    const renderRow = (title, value) => {
        return (
            <View style={styles.rowContainer}>
                <Text style={styles.title}>
                    {title}
                </Text>
                <Text style={[styles.title, {flex: 1 }]}>
                    {value}
                </Text>
            </View>
        );
    };


    return (
        <View style={{flex: 1}}>
            <ImageBackground source={Images.mine_top_bg} style={{paddingHorizontal: 20, paddingTop: edges.top + 40, paddingBottom: 40}}>
                <View style={{flexDirection: 'row'}}>
                    <View style={{backgroundColor: '#0D8BFF', borderRadius: 4, width: 40, height: 40, justifyContent: 'center', alignItems: 'center'}}>
                        <Text style={{color: '#fff', fontSize: 14}}>
                            {avatarName}
                        </Text>
                    </View>
                    <View style={{justifyContent: 'space-between', marginLeft: 10}}>
                        <Text style={{color: '#333', fontSize: 16}}>
                        {meInfo.name || ''}
                        </Text>
                        <Text style={{color: '#999', fontSize: 14}}>
                            {mycompanyInfo.name || ''}
                        </Text>
                    </View>
                </View>
            </ImageBackground>
            <ScrollView
                refreshControl={<RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                        setRefreshing(true)
                        setTimeout(() => {
                            setRefreshing(false)
                        }, 1000);
                        fetchCompanyInfo()
                        fetchData()
                    }}
                />}
            >
                {renderInfo()}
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
            
            <AppBottomView/>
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
        width: 100
    },
})


export default MineView;

/**
 * {
"address": "创意岛大厦",
"affiliation": "1551838195738935298",
"affiliationCode": "",
"affiliationName": "",
"areaId": "1552944435164508161",
"briefIntroduction": "企业简介",
"businessType": "1551838600539602945",
"businessTypeCode": "",
"businessTypeName": "",
"childs": [],
"contactPerson": "李威",
"contactpsnFax": "0371-952401",
"contactpsnJob": "部门经理",
"contactpsnMail": "liwei@kingduns.com",
"contactpsnMobile": "15538078122",
"contactpsnPhone": "0371-952401",
"createTime": "2022-05-25 11:03:49",
"defaultAdmin": "",
"deleteFlag": 0,
"departmentIncharge": "市公安局",
"deptCode": "ZZJGD1659586659997",
"districtId": "1527942042103861250",
"id": "1529297157150842881",
"industry": "1551837644930351106",
"industryCode": "",
"industryName": "",
"jurisdictionType": "1",
"legalPerson": "梁宏",
"legalpsnFax": "0371-952401",
"legalpsnJob": "总经理",
"legalpsnMail": "lianghong@kingduns.com",
"legalpsnPhone": "0371-952401",
"levelCode": "8000",
"modifiedTime": "2023-03-21 15:52:22",
"name": "河南金盾信安检测评估中心有限公司",
"note": "等保测评机构",
"pathCode": "8000",
"postalCode": "450046",
"responsibleDepartment": "技术支撑部",
"shortName": "金盾信安",
"syBusOrgTypeCode": "",
"syBusOrgTypeId": "1602620164547305474",
"syBusOrgTypeName": "",
"type": 0,
"users": []
}
 */