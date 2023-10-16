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
import SignInStatistics from './app/views/signIn/signInStatistics';
import SignInStatisticsDetail from './app/views/signIn/signInStatisticsDetail';
import AnnounceView from './app/views/announce';
import { navigationRef } from './RootNavigation';
import AnnounceDetailView from './app/views/announce/AnnounceDetailView';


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
        <Tab.Screen name={'GP_announce'} component={AnnounceView}
                    options={{
                        tabBarLabel: '公告',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_announce_selected : Images.tabBar_announce_normal} />
                        ),
                    }}
        />
        <Tab.Screen name={'GP_signIn'} component={SignInListView}
                    options={{
                        tabBarLabel: '项目签到',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_signIn_selected : Images.tabBar_signIn_normal} />
                        ),
                    }}
        />
        <Tab.Screen name={'GP_feedback'} component={FeedbackAddView}
                    options={{
                        tabBarLabel: '问题反馈',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_feedback_selected : Images.tabBar_feedback_normal} />
                        ),
                    }}
        />
        <Tab.Screen name={'GP_mine'} component={MineView}
                    options={{
                        tabBarLabel: '我的',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.tabBar_mine_selected : Images.tabBar_mine_normal} />
                        ),
                    }}
        />
    </Tab.Navigator>;

const SignInTab = createBottomTabNavigator();
const SignInTabComponent = (props) => {
    
    return (
        <SignInTab.Navigator screenOptions={{
            tabBarActiveTintColor: '#1E67A7',
            tabBarInactiveTintColor: '#757575',
        }}>  
        <Tab.Screen name={'GP_signInView'}
                    options={{
                        headerShown: false,
                        tabBarLabel: '签到',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.signin_selected : Images.signin_normal} />
                        ),
                    }}
        >
            {(p) => <SignInView {...p} paramsData={props.route.params}/>}
        </Tab.Screen>
        <Tab.Screen name={'GP_signInStatistics'}
                    options={{
                        headerShown: false,
                        tabBarLabel: '统计',
                        tabBarIcon: ({ focused, color, size }) => (
                            <Image source={focused ? Images.signInStatistics_selected : Images.signInStatistics_normal}/>
                        ),
                    }}
        >
            {(p) => <SignInStatistics {...p} paramsData={props.route.params}/>}
        </Tab.Screen>
        </SignInTab.Navigator>
    )
};     

const routeNameRef = React.createRef();

const AppContainer = () => {


    return (
        <NavigationContainer ref={navigationRef}
            onReady={() => routeNameRef.current = navigationRef.current.getCurrentRoute().name}
            onStateChange={() => {
                const previousRouteName = routeNameRef.current
                const currentRouteName = navigationRef.current.getCurrentRoute().name
                console.log(`上一个路由： ${previousRouteName}`)
                console.log(`当前路由： ${currentRouteName}`)
                if (previousRouteName !== currentRouteName) {
                  // Do something here with it
                }
            
                // Save the current route name for later comparision
                routeNameRef.current = currentRouteName
            }}
        >
            <Stack.Navigator screenOptions={{headerBackTitleVisible: false, headerTintColor: '#333'}}>
                {/*<Stack.Screen options={{headerShown: false}} name={'GP_onPassLogin'} component={OnePassLogin}/>*/}
                {/*<Stack.Screen options={{headerShown: false}} name={'GP_login'} component={LoginView}/>*/}

                <Stack.Screen name={'GP_phoneLoginView'} component={PhoneLoginView}/>
                <Stack.Screen name={'GP_loginError'} component={LoginErrorView}/>
                <Stack.Screen name={'GP_faceAuthView'} component={FaceAuthView}/>

                <Stack.Screen options={{headerShown: false}} name={'GP_tabBar'} component={TabComponent}/>
                {/* <Stack.Screen name={'GP_signInView'} component={SignInView}/> */}
                <Stack.Screen options={{headerShown: true, title: '项目签到', headerBackImage: (props) => <Image source={Images.nav_back}/>}} name={'GP_signInTabbar'} component={SignInTabComponent}/>
                
                <Stack.Screen name={'GP_signInDetailView'} component={SignInDetailView}/>
                <Stack.Screen name={'GP_signInStatisticsDetail'} component={SignInStatisticsDetail}/>

                <Stack.Screen name={'GP_feedbackListView'} component={FeedbackListView}/>
                <Stack.Screen name={'GP_feedbackDetailView'} component={FeedbackDetailView}/>
                {/* <Stack.Screen name={'GP_feedbackAddView'} component={FeedbackAddView}/> */}
                <Stack.Screen name={'GP_announceDetailView'} component={AnnounceDetailView}/>
                
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppContainer;
