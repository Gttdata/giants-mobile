import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Meetings from '../screens/meetings/Meetings';

const Stack = createNativeStackNavigator();

const MeetingStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Meetings_Stack" component={Meetings} />

      {/* <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} /> */}
    </Stack.Navigator>
  )
}

export default MeetingStack