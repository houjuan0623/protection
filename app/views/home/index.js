
import React, { useEffect } from "react";
import {
    Image,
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

const Home = () => {

    const dimensions = useWindowDimensions();

    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({
            title: '网络安全等级保护测评活动监督平台',
        });
    }, [navigation])

    const renderTop = () => {
        const data = [
            {title: '进行中项目', value: '20', color: '#FC9637'},
            {title: '季度完成项目', value: '40', color: '#007AFF'},
            {title: '年度完成项目', value: '1523', color: '#24C88B'},
        ];

        return (
            <View style={{backgroundColor: '#fff', padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}}>
                {
                    data.map((item, index) => {
                        return (
                            <View key={index} style={{flex: 1, justifyContent: 'center', marginRight: index === data.length - 1 ? 0 : 10,
                                backgroundColor: item.color, borderRadius: 4, paddingVertical: 15, paddingHorizontal: 10}}>
                                <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 18}}>
                                    {item.value}
                                </Text>
                                <Text style={{color: '#fff', fontSize: 14, marginTop: 6}}>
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
        const data = [ {value:40, color: '#007AFF'}, {value:60, color: '#CCCCCC'}];
        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff'}}>
                <Text style={{color: '#333', fontSize: 16, marginVertical: 15, marginLeft: 10}}>
                    年度参与测评系统统计
                </Text>
                <View style={{flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-around', marginBottom: 25}}>
                    {
                        ['', '', ''].map((item, index) => {
                            return (
                                <View key={index} style={{ }}>
                                    <PieChart
                                        donut={true}
                                        innerRadius={30}
                                        radius={35}
                                        data={data}
                                        labelsPosition={'mid'}
                                        centerLabelComponent={() => <Text style={{color: '#666', fontSize: 17}}>40%</Text>}
                                    />
                                    <View style={{alignItems: 'center', marginTop: 5}}>
                                        <Text style={{fontSize: 14, color: '#333'}}>
                                            三级系统
                                        </Text>
                                        <Text style={{fontSize: 16, color: '#666', marginTop: 5}}>
                                            89个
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
        const data = ['', '', '', ''];
        return (
            <View style={{marginTop: 10, marginHorizontal: 10, borderRadius: 4, backgroundColor: '#fff'}}>
                <Text style={{color: '#333', fontSize: 16, marginVertical: 15, marginLeft: 10}}>
                    年度参与系统测评得分统计
                </Text>
                <View style={{flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 10, marginBottom: 15}}>
                    {
                        data.map((item, index) => {
                            return (
                                <View key={index} style={{width: (dimensions.width - 40) * 0.5, paddingHorizontal: 20, paddingVertical: 15,
                                    borderColor: '#F0F0F0', borderBottomWidth: index === data.length - 1 || index === data.length - 2 ? 0 : 1,
                                    borderRightWidth: index % 2 !== 0 ? 0 : 1,
                                }}>
                                    <Text style={{fontSize: 14, color: '#999'}}>
                                        得分
                                    </Text>
                                    <Text style={{fontSize: 18, color: '#666', fontWeight: 'bold', marginVertical: 5}}>
                                        70分以下
                                    </Text>
                                    <Text style={{fontSize: 12, color: '#999'}}>
                                        5%
                                    </Text>

                                    <View style={{height: 5, backgroundColor: '#CCCCCC', marginTop: 6}}>
                                        <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0,
                                            backgroundColor: '#FB3930', width: '20%'}}/>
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

        const titleArr = ['全部系统', '四级系统', '三级系统', '二级系统'];

        const data = [ {value:40, color: '#007AFF'}, {value:30, color: '#FC9637'}, {value:30, color: '#FB3930'}];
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
                            return (
                                <TouchableWithoutFeedback key={index}>
                                    <Text style={{color: index === 0 ? '#24C88B' : '#999', fontSize: 14}}>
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
                        data.map((item, index) => {
                            return (
                                <View key={index} style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20}}>
                                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                        <View style={{backgroundColor: '#FB3930', borderRadius: 0, height: 15, width: 40}}/>
                                        <Text style={{fontSize: 14, color: '#666', marginLeft: 10}}>
                                            高风险
                                        </Text>
                                    </View>
                                    <Text style={{fontSize: 14, color: '#333'}}>
                                        100
                                    </Text>
                                    <Text style={{fontSize: 14, color: '#333'}}>
                                        30%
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
                        <Row data={['准备活动', '测评启动会', 20]}
                             flexArr={[1.5, 2, 1.2]}
                             style={{height: 40}}
                             textStyle={styles.tableTitle}/>

                        <TableWrapper style={{flexDirection: 'row',}} >
                            <Col data={['现场实施']}
                                 flex={1.5}
                                 textStyle={styles.tableTitle}/>
                            <Rows data={[['首次会议', 40], ['实施签到', 30], ['末次会议', 100]]}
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
            <ScrollView contentContainerStyle={{paddingBottom: 10}}>
                {renderTop()}
                {renderStatistics1()}
                {renderStatistics2()}
                {renderStatistics3()}
                {renderStatistics4()}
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

