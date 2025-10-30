import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomNavigation} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import PrizeManagementScreen from '../screens/PrizeManagementScreen';
import WinnerRegistrationScreen from '../screens/WinnerRegistrationScreen';
import WinnerListScreen from '../screens/WinnerListScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6200ee',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
      tabBar={({navigation, state, descriptors, insets}) => (
        <BottomNavigation.Bar
          navigationState={state}
          safeAreaInsets={insets}
          onTabPress={({route, preventDefault}) => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (event.defaultPrevented) {
              preventDefault();
            } else {
              navigation.navigate(route.name);
            }
          }}
          renderIcon={({route, focused, color}) => {
            const {options} = descriptors[route.key];
            if (options.tabBarIcon) {
              return options.tabBarIcon({focused, color, size: 24});
            }
            return null;
          }}
          getLabelText={({route}) => {
            const {options} = descriptors[route.key];
            return options.tabBarLabel !== undefined
              ? options.tabBarLabel.toString()
              : options.title !== undefined
              ? options.title
              : route.name;
          }}
        />
      )}>
      <Tab.Screen
        name="PrizeManagement"
        component={PrizeManagementScreen}
        options={{
          tabBarLabel: '獎品維護',
          title: '獎品維護',
          tabBarIcon: ({color, size}) => (
            <Icon name="gift" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="WinnerRegistration"
        component={WinnerRegistrationScreen}
        options={{
          tabBarLabel: '登記得獎人員',
          title: '登記得獎人員',
          tabBarIcon: ({color, size}) => (
            <Icon name="account-plus" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="WinnerList"
        component={WinnerListScreen}
        options={{
          tabBarLabel: '得獎人列表',
          title: '目前得獎人列表',
          tabBarIcon: ({color, size}) => (
            <Icon name="format-list-bulleted" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
