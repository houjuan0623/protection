
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    Image,
    RefreshControl,
    ScrollView, StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    useWindowDimensions,
    View,
} from "react-native";
import { useNavigation } from '@react-navigation/native';
import { PieChart } from 'react-native-gifted-charts';
import { Images } from "../../constants/Images";
import { Cell, Col, Cols, Row, Rows, Table, TableWrapper } from "../../components/table";
import { ApiPath, GetAxios } from "../../api/api";
import Toast from "../../components/toast/Toast";
import _, { values } from "lodash";
import AppBottomView from "../../components/appBottomView";

const Home = () => {

    const dimensions = useWindowDimensions();

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
        });
    }, [navigation])

    const [refreshing, setRefreshing] = useState(false)

    const [projectData, setProjectData] = useState([
        {title: '进行中项目', value: '0', color: '#FC9637'},
        {title: '季度完成项目', value: '0', color: '#007AFF'},
        {title: '年度完成项目', value: '0', color: '#24C88B'},
    ])

    // 年度参与测评系统统计
    const [systemData, setSystemData] = useState([
        {title: '二级系统', value: '0', color: '#24C88B', ratio: 0},
        {title: '三级系统', value: '0', color: '#007AFF', ratio: 0},
        {title: '四级系统', value: '0', color: '#FC9637', ratio: 0}
    ])

    // 年度参与系统测评得分统计
    const [scoreData, setScoreData] = useState([
        {title: '70分以下', ratio: 0},
        {title: '70分-80分', ratio: 0},
        {title: '80分-90分', ratio: 0},
        {title: '90分以上', ratio: 0},
    ])

    // 风险
    const [riskData, setRiskData] = useState([
        {title: '高风险', value: '0', color: '#FB3930', ratio: 0},
        {title: '中风险', value: '0', color: '#FC9637', ratio: 0},
        {title: '低风险', value: '0', color: '#007AFF', ratio: 0},
    ])

    const [firstNum, setFirstNum] = useState('0')
    const [carryOutNum, setCarryOutNum] = useState('0')
    const [lastNum, setLastNum] = useState('0')

    const riskTypeRef = useRef(null)
    const [riskType, setRiskType] = useState(0)
    
    useEffect(() => {
        //组件每次挂载完，riskTypeRef.current会存储上最新的值
        riskTypeRef.current = riskType
    }, [riskType])

    useEffect(() => {
        onRefresh()
    }, [])
    
    const onRefresh = () => {
        fetchData()
        fetchRiskData()
    }

    const fetchData = async () => {

        let res = await GetAxios(ApiPath.homePageStatistics)
        if (res.code === 200) {
            let data = res.data || {}

            let newProjectData = _.cloneDeep(projectData)
            newProjectData[0]['value'] = data.underWayNum || '0'
            newProjectData[1]['value'] = data.quarterNum || '0'
            newProjectData[2]['value'] = data.yearNum || '0'
            setProjectData(newProjectData)

            let newSystemData = _.cloneDeep(systemData)
            newSystemData[0].value = data.secondLevelNum || '0'
            newSystemData[0].ratio = data.secondLevelPercent || 0
            newSystemData[1].value = data.thirdLevelNum || '0'
            newSystemData[1].ratio = data.thirdLevelPercent || 0
            newSystemData[2].value = data.fourthLevelNum || '0'
            newSystemData[2].ratio = data.fourthLevelPercent || 0
            setSystemData(newSystemData)

            let newScoreData = _.cloneDeep(scoreData)
            newScoreData[0].ratio = data.seventyBelowPercent || 0
            newScoreData[1].ratio = data.eightyBelowPercent || 0
            newScoreData[2].ratio = data.ninetyBelowPercent || 0
            newScoreData[3].ratio = data.ninetyAbovePercent || 0  // ninetyAboveNum
            setScoreData(newScoreData)

            setFirstNum(data.firstConferenceNum || '0')
            setCarryOutNum(data.carryOutNum || '0')
            setLastNum(data.lastConferenceNum || '0')
        } else {
            // Toast.show(res.msg);
        }
    }

    const fetchRiskData = async () => {
        let res = await GetAxios(ApiPath.riskStatistics, {
            type: riskTypeRef.current
        })
        if (res.code === 200) {
           let data = res.data || {}

           let newRiskData = _.cloneDeep(riskData)
           newRiskData[0].value = data.highRiskNum || '0'
           newRiskData[0].ratio = data.highRiskRate || 0
           newRiskData[1].value = data.middleRiskNum || '0'
           newRiskData[1].ratio = data.middleRiskRate || 0
           newRiskData[2].value = data.lowRiskNum || '0'
           newRiskData[2].ratio = data.lowRiskRate || 0
           setRiskData(newRiskData)
        } else {
            // Toast.show(res.msg);
        }
    }

    const renderTop = () => {
    
        return (
            <View style={{backgroundColor: '#fff', padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                {
                    projectData.map((item, index) => {
                        return (
                            <View key={index} style={{flex: 1, justifyContent: 'center', marginRight: index === projectData.length - 1 ? 0 : 10,
                                backgroundColor: item.color, borderRadius: 4, paddingVertical: 15, paddingHorizontal: 10}}>
                                <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 18}}>
                                    {item.value}
                                </Text>
                                <Text style={{color: '#fff', fontSize: 12.5, marginTop: 6}}>
                                    {item.title}
                                </Text>
                            </View>
                        );
                    })
                }
            </View>
        );
    };

    const renderStatistics1 = () => {

        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff'}}>
                <Text style={{color: '#333', fontSize: 16, marginVertical: 15, marginLeft: 10}}>
                    年度参与测评系统统计
                </Text>
                <View style={{flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', marginBottom: 25}}>
                    {
                        systemData.map((item, index) => {
                            return (
                                <View key={index} style={{ }}>
                                    <PieChart
                                        donut={true}
                                        innerRadius={30}
                                        radius={35}
                                        data={[ 
                                            {value: parseFloat(item.ratio), color: item.color}, 
                                            {value: 100 - parseFloat(item.ratio), color: '#CCCCCC'}
                                        ]}
                                        labelsPosition={'mid'}
                                        centerLabelComponent={() => <Text style={{color: '#666', fontSize: 17}}>
                                            {`${parseFloat(item.ratio)}%`}
                                        </Text>}
                                    />
                                    <View style={{alignItems: 'center', marginTop: 5}}>
                                        <Text style={{fontSize: 14, color: '#333'}}>
                                            {item.title}
                                        </Text>
                                        <Text style={{fontSize: 16, color: '#666', marginTop: 5}}>
                                            {`${item.value}个`}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })
                    }
                </View>
            </View>
        );
    };

    const renderStatistics2 = () => {
       
        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff'}}>
                <Text style={{color: '#333', fontSize: 16, marginVertical: 15, marginLeft: 10}}>
                    年度参与系统测评得分统计
                </Text>
                <View style={{flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 10, marginBottom: 15}}>
                    {
                        scoreData.map((item, index) => {
                            return (
                                <View key={index} style={{width: (dimensions.width - 40) * 0.5, paddingHorizontal: 20, paddingVertical: 15,
                                    borderColor: '#F0F0F0', borderBottomWidth: index === scoreData.length - 1 || index === scoreData.length - 2 ? 0 : 1,
                                    borderRightWidth: index % 2 !== 0 ? 0 : 1,
                                }}>
                                    <Text style={{fontSize: 14, color: '#999'}}>
                                        得分
                                    </Text>
                                    <Text style={{fontSize: 18, color: '#666', fontWeight: 'bold', marginVertical: 5}}>
                                        {item.title}
                                    </Text>
                                    <Text style={{fontSize: 12, color: '#999'}}>
                                        {`${parseFloat(item.ratio)}%`}
                                    </Text>

                                    <View style={{height: 5, backgroundColor: '#CCCCCC', marginTop: 6}}>
                                        <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0,
                                            backgroundColor: '#FB3930', width: `${parseFloat(item.ratio)}%`}}/>
                                    </View>
                                </View>
                            );
                        })
                    }
                </View>
            </View>
        );
    };

    const renderStatistics3 = () => {

        const titleArr = ['全部系统', '二级系统', '三级系统', '四级系统'];

        let data = []
        let ratio = parseFloat(riskData[0].ratio)
        let ratio1 = parseFloat(riskData[1].ratio)
        let ratio2 = parseFloat(riskData[2].ratio)
        if (ratio > 0 && ratio1 > 0 && ratio2 > 0) {
            riskData.forEach((i, e) => {
                data.push({value:parseFloat(e.value), color: e.color})
            })
        } else if (ratio > 0 && ratio1 > 0 && ratio2 <= 0) {
            data.push({value:ratio, color: riskData[0].color})
            data.push({value:ratio1, color: riskData[1].color})
            data.push({value:100 - ratio - ratio1, color: '#ccc'})
        } else if (ratio > 0 && ratio1 <= 0 && ratio2 > 0) {
            data.push({value:ratio, color: riskData[0].color})
            data.push({value:100 - ratio - ratio2, color: '#ccc'})
            data.push({value:ratio2, color: riskData[2].color})
        } else if (ratio > 0 && ratio1 <= 0 && ratio2 <= 0) {
            data.push({value:ratio, color: riskData[0].color})
            data.push({value:100 - ratio, color: '#ccc'})
        } else if (ratio <= 0 && ratio1 > 0 && ratio2 > 0) {
            data.push({value:100 - ratio - ratio2, color: '#ccc'})
            data.push({value:ratio1, color: riskData[1].color})
            data.push({value:ratio2, color: riskData[2].color})
        } else if (ratio <= 0 && ratio1 <= 0 && ratio2 > 0) {
            data.push({value:ratio2, color: riskData[2].color})
            data.push({value:100 - ratio2, color: '#ccc'})
        } else if (ratio <= 0 && ratio1 <= 0 && ratio2 <= 0) {
            data.push({value:100, color: '#ccc'})
        } else if (ratio <= 0 && ratio1 > 0 && ratio2 <= 0) {
            data.push({value:ratio1, color: riskData[1].color})
            data.push({value:100 - ratio1, color: '#ccc'})
        } else {
            riskData.forEach((i, e) => {
                data.push({value:parseFloat(e.value), color: e.color})
            })
        }
        

        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff', padding: 10}}>
                <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={{color: '#333', fontSize: 16}}>
                        年度参与系统风险统计
                    </Text>
                    <TouchableOpacity hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}>
                        <Image source={Images.right_arrow}/>
                    </TouchableOpacity>
                </View>

                <View style={{paddingHorizontal: 35, marginVertical: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around'}}>
                    {
                        titleArr.map((item, index) => {
                            let color = '#999'
                            if (index === 0) {
                                color = riskType === 0 ? '#24C88B' : '#999'
                            } else {
                                color = riskType - 1 === index ? '#24C88B' : '#999'
                            }
                            return (
                                <TouchableWithoutFeedback key={index} hitSlop={{left: 0, right: 0, top: 10, bottom: 10}} onPress={() => {
                                    if (index == 0) {
                                        riskTypeRef.current = 0
                                        setRiskType(0)
                                    } else {
                                        riskTypeRef.current = index + 1
                                        setRiskType(index + 1)
                                    }
                                    fetchRiskData()
                                }}>
                                    <Text style={{color, fontSize: 14}}>
                                        {item}
                                    </Text>
                                </TouchableWithoutFeedback>
                            )
                        })
                    }
                </View>
                <View style={{alignItems: 'center'}}>
                    <PieChart
                        donut={true}
                        innerRadius={50}
                        radius={80}
                        data={data}
                    />
                </View>
                <View style={{paddingHorizontal: 30, marginTop: 15}}>
                    {
                        riskData.map((item, index) => {
                            return (
                                <View key={index} style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20}}>
                                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                        <View style={{backgroundColor: item.color, borderRadius: 0, height: 15, width: 40}}/>
                                        <Text style={{fontSize: 14, color: '#666', marginLeft: 10}}>
                                            {item.title}
                                        </Text>
                                    </View>
                                    <Text style={{fontSize: 14, color: '#333'}}>
                                        {parseFloat(item.ratio)}
                                    </Text>
                                    <Text style={{fontSize: 14, color: '#333'}}>
                                        {`${parseFloat(item.ratio)}%`}
                                    </Text>
                                </View>
                            )
                        })
                    }
                </View>
            </View>
        )
    }

    const renderStatistics4 = () => {

        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff', padding: 10}}>
                <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                    <Text style={{color: '#333', fontSize: 16}}>
                        年度参与项目签到统计
                    </Text>
                    <TouchableOpacity hitSlop={{top: 10, left: 10, right: 10, bottom: 10}}>
                        <Image source={Images.right_arrow}/>
                    </TouchableOpacity>
                </View>
                <View style={{marginTop: 10}}>
                    <Table style={{}} borderStyle={{borderColor: '#ccc', borderWidth: 1}}>
                        <Row data={['项目阶段', '签到类型', '签到次数']}
                             flexArr={[1.5, 2, 1.2]}
                             style={styles.tableHead}
                             textStyle={styles.tableTitle}/>
                        {/* <Row data={['准备活动', '测评启动会', 20]}
                             flexArr={[1.5, 2, 1.2]}
                             style={{height: 40}}
                             textStyle={styles.tableTitle}/> */}

                        <TableWrapper style={{flexDirection: 'row',}} >
                            <Col data={['现场实施']}
                                 flex={1.5}
                                 textStyle={styles.tableTitle}/>
                            <Rows data={[['首次会议', firstNum], ['实施签到', carryOutNum], ['末次会议', lastNum]]}
                                  heightArr={[40, 40, 40]}
                                  flexArr={[2, 1.2]}
                                  textStyle={styles.tableTitle}
                            />
                        </TableWrapper>
                    </Table>
                </View>
            </View>
        )
    }

    return (
        <View style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <ScrollView contentContainerStyle={{paddingBottom: 10}}
                refreshControl={<RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                        setRefreshing(true)
                        setTimeout(() => {
                            setRefreshing(false)
                        }, 1000);
                        onRefresh()
                    }}
                />}
            >
                {renderTop()}
                {renderStatistics1()}
                {renderStatistics2()}
                {renderStatistics3()}
                {renderStatistics4()}
                
                <AppBottomView/>
            </ScrollView>
            
        </View>
    );
};

const styles = StyleSheet.create({
    tableHead: {
        height: 40,
        backgroundColor: '#F0F0F0'
    },
    tableTitle: {
        fontSize: 14,
        color: '#333',
        marginLeft: 10,
    }
});

export default Home;

