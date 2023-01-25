import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { CreatePosts, Posts, PostsComments } from '../screens/posts';
import Sample from '../screens/posts/Sample';
import Meetings from '../screens/meetings/Meetings';
import CreateMeet from '../screens/meetings/CreateMeet';
import EditMeet from '../screens/meetings/EditMeet';

const Stack = createNativeStackNavigator();

const MeetingStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Meetings_Stack" component={Meetings} />
      <Stack.Screen name="CreateMeet_Stack" component={CreateMeet} />
      <Stack.Screen name="EditMeet_Stack" component={EditMeet} />
      {/* <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} /> */}
    </Stack.Navigator>
  )
}

export default MeetingStack