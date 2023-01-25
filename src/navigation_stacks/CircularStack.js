import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { CreatePosts, Posts, PostsComments } from '../screens/posts';
import Sample from '../screens/posts/Sample';
import { Circulars, CreateCircular, EditCircular } from '../screens/circulars';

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