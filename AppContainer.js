import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginView from './app/views/login';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './app/views/home';
import { Image } from "react-native";
import { Images } from './app/constants/Images';
import SignInListView from './app/views/signIn';
import MineView from './app/views/mine';
import LoginErrorView from './app/views/login/loginErrorView';
import SignInView from './app/views/signIn/signInView';
import SignInDetailView from './app/views/signIn/signInDetailView';
import FaceAuthView from './app/views/login/faceAuthView';
import OnePassLogin from './app/views/login/onePassLogin';
import PhoneLoginView from './app/views/login/phoneLogin';
import FeedbackView from './app/views/feedback';
import FeedbackListView from './app/views/feedback/feedbackList';
import FeedbackDetailView from './app/views/feedback/feedbackDetail';
import FeedbackAddView from './app/views/feedback/feedbackAdd';
import { getToken } from './app/storage';


const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();

const TabComponent = () =>
    <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: '#1E67A7',
        tabBarInactiveTintColor: '#757575',
    }}>
        <Tab.Screen name={'GP_home'} component={Home}
                    options={{
                        tabBarLabel: '首页',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_home_selected : Images.tabBar_home_normal} />
                        ),
                    }}
        />
        {/* <Tab.Screen name={'GP_announce'} component={SignInListView}
                    options={{
                        tabBarLabel: '公告',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={Images.tabBar_announce_normal} style={{tintColor: focused ? '#1E67A7' : '#757575'}}/>
                        ),
                    }}
        /> */}
        <Tab.Screen name={'GP_signIn'} component={SignInListView}
                    options={{
                        tabBarLabel: '项目签到',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_signIn_selected : Images.tabBar_signIn_normal} />
                        ),
                    }}
        />
        {/* <Tab.Screen name={'GP_feedback'} component={FeedbackView}
                    options={{
                        tabBarLabel: '问题反馈',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_feedback_selected : Images.tabBar_feedback_normal} />
                        ),
                    }}
        /> */}
        <Tab.Screen name={'GP_mine'} component={MineView}
                    options={{
                        tabBarLabel: '我的',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={Images.tabBar_mine_normal} style={{tintColor: focused ? '#1E67A7' : '#757575'}}/>
                        ),
                    }}
        />
    </Tab.Navigator>;

const AppContainer = () => {


    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerBackTitleVisible: false, headerTintColor: '#333'}}>
                {/*<Stack.Screen options={{headerShown: false}} name={'GP_onPassLogin'} component={OnePassLogin}/>*/}
                {/*<Stack.Screen options={{headerShown: false}} name={'GP_login'} component={LoginView}/>*/}

                <Stack.Screen name={'GP_phoneLoginView'} component={PhoneLoginView}/>
                <Stack.Screen name={'GP_loginError'} component={LoginErrorView}/>
                <Stack.Screen name={'GP_faceAuthView'} component={FaceAuthView}/>

                <Stack.Screen options={{headerShown: false}} name={'GP_tabBar'} component={TabComponent}/>
                <Stack.Screen name={'GP_signInView'} component={SignInView}/>
                <Stack.Screen name={'GP_signInDetailView'} component={SignInDetailView}/>
                <Stack.Screen name={'GP_feedbackListView'} component={FeedbackListView}/>
                <Stack.Screen name={'GP_feedbackDetailView'} component={FeedbackDetailView}/>
                <Stack.Screen name={'GP_feedbackAddView'} component={FeedbackAddView}/>

            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppContainer;
