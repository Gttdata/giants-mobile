import {View, Text} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const MemberStack = () => {
  return (
    <Stack.Navigator initialRouteName="CommunityMember" screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="Community_Stack" component={Community} />
      <Stack.Screen name="Community_Federation" component={Federation} />
      <Stack.Screen name="Community_Units" component={Units} />
      <Stack.Screen name="Community_Groups" component={Groups} /> */}
      {/* <Stack.Screen name="CommunityMember" component={Members} />
      <Stack.Screen name="CommunityCreateMember" component={CreateMember} />
      <Stack.Screen name="CommunityEditMember" component={EditMember} /> */}
    </Stack.Navigator>
  );
};

export default MemberStack;
