
import React from "react";
import {View, Text} from 'react-native'; 

const AppBottomView = (style={}) => {

    return (
        <Text style={{margin: 20, textAlign: 'center', ...style}} adjustsFontSizeToFit={true} numberOfLines={1}>
            技术支撑单位：河南金盾信安检测评估中心有限公司
        </Text>
    )
}

export default AppBottomView;