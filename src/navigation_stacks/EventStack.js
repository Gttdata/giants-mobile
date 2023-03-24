import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { CreatePosts, Posts, PostsComments } from '../screens/posts';
import Sample from '../screens/posts/Sample';
import { CreateEvent, EditEvent, Events } from '../screens/events';
import UploadDetailsEvent from '../screens/events/UploadDetailsEvent';

const Stack = createNativeStackNavigator();

const EventStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="Events_Stack" component={Events} />
      <Stack.Screen name="CreateEvent_Stack" component={CreateEvent} />
      <Stack.Screen name="EditEvent_Stack" component={EditEvent} />
      <Stack.Screen name="UploadDetailsEvent_Stack" component={UploadDetailsEvent} /> */}
      {/* <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} /> */}
    </Stack.Navigator>
  )
}

export default EventStack