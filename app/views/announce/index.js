import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import { View, TouchableOpacity, Text, FlatList } from "react-native";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import { ApiPath, GetAxios, PostAxios, PostFormAxios } from "../../api/api";
import RefreshListView, { RefreshState } from "../../components/RefreshListView";


const AnnounceView = () => {

  const navigation = useNavigation()
  useEffect(() => {
    navigation.setOptions({
      title: '公告',
      // headerRight: () => <View style={{marginRight: 12}}>
      //     <TouchableOpacity onPress={() => {
             
      //     }}>
      //         <Text style={{fontSize: 16, color: '#1E67A7'}}>全部已读</Text>
      //     </TouchableOpacity>
      // </View>,
    })
  }, [navigation])

  const [data, setData] = useState([])
  const [refreshState, setRefreshState] = useState(RefreshState.Idle)

  const pageNum = useRef(1)

  useEffect(() => {
    onHeaderRefresh()
  }, [])

  const loadData = async() => {
    const formData = new FormData();
    let query = {
      pageNum: pageNum.current,
      pageSize: 20,
      queryData: [],
      orderby: []
    };
    formData.append('query', JSON.stringify(query));

    try {
      const res = await PostFormAxios(ApiPath.noticeList, formData)
      console.log(res)
      if (res.code === 200) {
        const arr = res.data || {}
        let pageNum = arr.pageNum || 0
        let total = arr.total || 0
        let records = arr.records || []
        let newArr = [];
        if (pageNum === 1) {
          newArr = records
          setData(newArr)
        } else {
          newArr = data.concat(records);
          setData(newArr)
        }
        
        if (newArr.length === 0) {
          setRefreshState(RefreshState.EmptyData);
        } else {
          if (newArr.length < total) {
            setRefreshState(RefreshState.Idle);
          } else {
            setRefreshState(RefreshState.NoMoreData);
          }
        }
      } else {
        setRefreshState(RefreshState.Failure);
      }

    } catch (error) {
      console.log('==========')
      console.log(error)
      setRefreshState(RefreshState.Failure);
    }
  }

  onHeaderRefresh = () => {
    pageNum.current = 1
    setRefreshState(RefreshState.HeaderRefreshing);
    loadData()
  }

  onFooterRefresh = () => {
    pageNum.current+=1
    setRefreshState(RefreshState.FooterRefreshing);
    loadData()
  }

  onCell = (item) => {
    navigation.navigate('GP_announceDetailView', {
      id: item.id 
    })
  }


  const renderItem = ({item}) => {
    return (
      <TouchableWithoutFeedback onPress={() => onCell(item)}>
        <View style={{padding: 10, alignItems: 'center'}}>
          <View style={{height: 24, borderRadius: 12, paddingHorizontal: 8,
              backgroundColor: '#CCCCCC', justifyContent: 'center', marginBottom: 12}}>
              <Text style={{color: '#fff', fontSize: 12}}>
                  {item.publishTime || ''}
              </Text>
          </View>
          <View style={{backgroundColor: '#fff', borderRadius: 4, paddingHorizontal: 10, width: '100%'}}>
              {/* <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 12}}>
                  <Text style={{color: '#999', fontSize: 14}}>
                      {``}
                  </Text>
              </View> */}
              <Text style={{fontSize: 14, color: '#333', marginTop: 12}}>
                  {item.title || ''}
              </Text>

              <View style={{flexDirection: 'row', marginTop: 10, flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 10, alignItems: 'center'}}>
                {/* <View style={{backgroundColor: '#FB3930', borderRadius: 4, width: 8, height: 8, marginRight: 5}}/> */}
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
    <View style={{flex: 1}}>
      <RefreshListView
        style={{marginTop: 10, flex: 1}}
        keyExtractor={(item ,index) => index.toString()}
        data={data}
        renderItem={renderItem}
        refreshState={refreshState}
        onHeaderRefresh={onHeaderRefresh}
        // onFooterRefresh={onFooterRefresh}
      />
    </View>
  )
}

export default AnnounceView