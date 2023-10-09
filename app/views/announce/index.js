import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, Text, FlatList } from "react-native";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import { ApiPath, GetAxios, PostAxios, PostFormAxios } from "../../api/api";


const AnnounceView = () => {

  const navigation = useNavigation()
  useEffect(() => {
    navigation.setOptions({
      title: '公告',
      headerRight: () => <View style={{marginRight: 12}}>
          <TouchableOpacity onPress={() => {
             
          }}>
              <Text style={{fontSize: 16, color: '#1E67A7'}}>全部已读</Text>
          </TouchableOpacity>
      </View>,
    })
  }, [navigation])

  const [data, setData] = useState(['', ''])
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async() => {
    const formData = new FormData();
    let query = {
      pageNum: 1,
      pageSize: 20,
      queryData: [],
      orderby: []
    };
    formData.append('query', JSON.stringify(query));

    const res = await PostFormAxios(ApiPath.noticeList, formData)
  }

  const renderItem = ({item}) => {
    return (
      <TouchableWithoutFeedback>
        <View style={{padding: 10, alignItems: 'center'}}>
          <View style={{height: 24, borderRadius: 12, paddingHorizontal: 8,
              backgroundColor: '#CCCCCC', justifyContent: 'center', marginBottom: 12}}>
              <Text style={{color: '#fff', fontSize: 12}}>
                  {'2023-09-26'}
              </Text>
          </View>
          <View style={{backgroundColor: '#fff', borderRadius: 4, paddingHorizontal: 10, width: '100%'}}>
              <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 12}}>
                  <Text style={{color: '#999', fontSize: 14}}>
                      {`张三`}
                  </Text>
              </View>
              <Text style={{fontSize: 14, color: '#333', marginVertical: 12}}>
                  {'合规咨询事业部修改了公告：《河南电力调度控制中心《关于进一步规范并网电厂安全防护评估工作的通知》：按照国家要求高标准、高质量开展并网电厂安全防护评估工作！》'}
              </Text>

              <View style={{flexDirection: 'row', marginTop: 10, flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 10, alignItems: 'center'}}>
                <View style={{backgroundColor: '#FB3930', borderRadius: 4, width: 8, height: 8, marginRight: 5}}/>
                <Text style={{fontSize: 12, color: '#1E67A7'}}>
                  查看详情
                </Text>
              </View>

          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }

  return (
    <View>
      <FlatList
        style={{marginTop: 10}}
        keyExtractor={(item ,index) => index.toString()}
        data={data}
        renderItem={renderItem}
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
  )
}

export default AnnounceView