import {Linking, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useCallback} from 'react';
import Header from '../../components/Header';
import Header2 from '../../components/Header2';
import { BACKGROUND_COLOR } from '../../constants/Constants';

const DATA = [
  {
    label: 'New BOD Selection & submission for Approval By Group President',
    link: 'https://www.youtube.com/watch?v=2vy8Pdlfcp0',
  },
  {
    label: 'BOD Approval Process By Unit Director',
    link: 'https://www.youtube.com/watch?v=zDxxKvzyoeI',
  },
  {
    label: 'How to upload project details in Giants Application',
    link: 'https://www.youtube.com/watch?v=9rpu27QuQ-c',
  },
  {
    label: 'Understanding Dashboard Feature',
    link: 'https://www.youtube.com/watch?v=qKRhUo7HXAA',
  },
  {
    label: 'How To Create Circular Using Circular Feature',
    link: 'https://www.youtube.com/watch?v=3biLhbZLL8s',
  },
  {
    label: 'How To Create Meeting Using Meeting feature',
    link: 'https://www.youtube.com/watch?v=DlxmWvZpdSk',
  },
  {
    label: 'How To Create Post In Giants Application',
    link: 'https://www.youtube.com/watch?v=NJ7viKhrIKI',
  },
  {
    label: 'How to recover Password using Forgot Password Facility',
    link: 'https://www.youtube.com/watch?v=DPA23Ud9gC8',
  },
  {
    label: 'How to use Community feature In Giants App',
    link: 'https://www.youtube.com/watch?v=0TI8c8P7Jds',
  },
  {
    label: 'How to Change Password in Giants App',
    link: 'https://www.youtube.com/watch?v=A07vdGjyeiI',
  },
  {
    label: 'How to create Event in Giants App',
    link: 'https://www.youtube.com/watch?v=2KGry1Z-Lvk',
  },
  {
    label: 'How to manage profile in Giants app',
    link: 'https://www.youtube.com/watch?v=nPv-qk-o3Ww',
  },
  {
    label: 'How To Create Member in Giants App',
    link: 'https://www.youtube.com/watch?v=VszsNG5hysE',
  },

];

const openYT = async (item) => {
    try {
    Linking.openURL(item.link);
        
    } catch (error) {
        console.error("Open YT error",error);
    }
}

const UserManuals = ({navigation}) => {
  return (
    <View style={{flex: 1, backgroundColor: BACKGROUND_COLOR}}>
      <Header2
        title={'Video Manual'}
        onBack={() => {
          navigation.goBack();
        }}
      />
      <ScrollView style={{padding: 20}}>
        {DATA.map((item, index) => (
                    <Text
                    key={`key_${index}`}
                    onPress={() => {
                        openYT(item);
                    }}
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 12,
                      color: '#1890ff',
                      marginBottom: 14,
                    }}>
                    {(index+1) + ". " + item.label}
                  </Text>
        ))}
      </ScrollView>
    </View>
  );
};

export default UserManuals;

const styles = StyleSheet.create({});
