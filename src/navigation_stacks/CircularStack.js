import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import  CreateCircular  from '../screens/circulars/CreateCircular';
import  Circulars  from '../screens/circulars/Circulars';
import  EditCircular  from '../screens/circulars/EditCircular';

const Stack = createNativeStackNavigator();

const CircularStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Circulars_Stack" component={Circulars} />
      <Stack.Screen name="CreateCircular_Stack" component={CreateCircular} />
      <Stack.Screen name="EditCircular_Stack" component={EditCircular} />
      {/* <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} /> */}
    </Stack.Navigator>
  )
}

export default CircularStack