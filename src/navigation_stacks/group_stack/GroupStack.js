import {View, Text} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { BODGroup, CreateGroup, EditGroup, Groups } from '../../screens/community/groups';

const Stack = createNativeStackNavigator();
 
const GroupStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>

    </Stack.Navigator>
  );
};

export default GroupStack;
