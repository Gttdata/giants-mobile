import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { CreatePosts, Posts, PostsComments } from '../screens/posts';
import Sample from '../screens/posts/Sample';

const Stack = createNativeStackNavigator();

const PostStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Posts_Stack" component={Posts} />
      {/* <Stack.Screen name="CreatePosts_Stack" component={CreatePosts} /> */}
      {/* <Stack.Screen name="Posts_Comments" component={Sample} /> */}
      {/* <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} /> */}
    </Stack.Navigator>
  )
}

export default PostStack