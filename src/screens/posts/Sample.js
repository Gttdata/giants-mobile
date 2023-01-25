import {Image, StyleSheet, Text, View, Dimensions} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const width = Dimensions.get("screen").width;

const Sample = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F2F2F2',
      }}>









<SkeletonPlaceholder>
{/* <View style={{ marginLeft: 20, marginTop: 20 }}>
          <View style={{ width: 350, height: 200 }} />
          <View style={{ marginTop: 6, width: 260, height: 20, borderRadius: 5 }} />
          <View style={{ marginTop: 6, width: 350, height: 70, borderRadius: 10 }} />
        </View>  */}



        
        <View style={{ marginLeft: 20, marginTop: 20, height: 290, width: width }}>
            <View style={{flexDirection: 'row', height: 100, }}>
            <View style={{ width: 90, height: 90, marginRight:20 , borderRadius: 45 }} />
            <View>
                <View style={{height: 26, width: width * 0.65, }}/>
                <View style={{ width: width * 0.31, height: 26,marginVertical: 4, borderRadius: 5 }} />
                <View style={{ width: width * 0.45, height: 26, borderRadius: 5 }} />
            </View>
            </View>
            <View style={{width: width * 8, height: 95, borderRadius: 5 }} />
            <View style={{width: width * 8, height: 48, borderRadius: 5, marginTop: 14 }} />
            {/* <View style={{flexDirection: 'row', height: 90, }}>
                <View style={{height: 40, width: width * 22, }}/>
                <View style={{height: 40, width: width * 22, marginHorizontal: 20}}/>
                <View style={{height: 40, width: width * 22, }}/>
            </View> */}
          
        </View>
</SkeletonPlaceholder>

      <Text>Sample</Text>



    </View>
  );
};

export default Sample;

const styles = StyleSheet.create({});



{/* <View style={{ marginLeft: 20, marginTop: 20 }}>
          <View style={{ width: 350, height: 200 }} />
          <View style={{ marginTop: 6, width: 260, height: 20, borderRadius: 5 }} />
          <View style={{ marginTop: 6, width: 350, height: 70, borderRadius: 10 }} />
        </View> */}