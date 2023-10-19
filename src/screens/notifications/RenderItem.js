import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect} from 'react';
import {Image} from 'react-native';
import moment from 'moment';
import {
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  SECONDARY_TEXT_COLOR,
  TIRNARY_TEXT_COLOR,
  windowHeight,
} from '../../constants/Constants';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color';

const RenderItem = ({item, setImgIsVisible}) => {
  const opac = useSharedValue(0);

  useEffect(() => {
    opac.value = withTiming(1, {duration: 700}, e => {
      console.log('animCallback', e);
    });
  }, []);

  const sty = useAnimatedStyle(() => {
    return {
      opacity: opac.value,
      transform: [
        {scale: interpolate(opac.value, [0, 1], [0.7, 1], Extrapolation.CLAMP)},
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.containerSty
        ,
        sty,
      ]}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
      <Text style={styles.title}>{item.TITLE}</Text>
      <Text style={styles.time}>
        {moment(item.CREATED_MODIFIED_DATE).format('DD MMM YYYY, h:mm A')}
      </Text>
      </View>
      <Text style={styles.desc}>{item.DESCRIPTION ? item.DESCRIPTION.trim() : null}</Text>

      {item.ATTACHMENT != '' ? (
        <TouchableOpacity
          onPress={() => {
            setImgIsVisible({visible: true, data: [{uri: item.ATTACHMENT}]});
          }}>
          <Image
            source={{uri: item.ATTACHMENT}}
            style={styles.imgSty}
            resizeMode="contain"
          />
        </TouchableOpacity>
      ) : null}

      <Text style={styles.sender}>Sender: {item.NOTIFY_SENDER_NAME}</Text>

    </Animated.View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  containerSty: {
    elevation: 4,
    shadowColor: '#000',
    width: '100%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: BORDER_RADIUS,
  },
  title: {fontFamily: 'Poppins-Medium', color: NEW_TEXT_DARK_COLOR, fontSize: 14, flex: 1.2},
  desc: {
    fontFamily: 'Poppins-Regular',
    color: NEW_TEXT_SECONDARY_COLOR,
    fontSize: 12,
    marginTop: 6
  },
  sender: {
    fontFamily: 'Poppins-Regular',
    color: NEW_TEXT_SECONDARY_COLOR,
    fontSize: 10,
    textTransform: 'capitalize',
    textAlign: 'left',
    marginTop: 10
  },
  time: {
    fontFamily: 'Poppins-Regular',
    color: NEW_TEXT_SECONDARY_COLOR,
    fontSize: 10,
    textAlign: 'right',
    flex: 1
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 45,
    paddingHorizontal: 25,
    width: '100%',
    marginVertical: 10,
  },
  elevation: {
    elevation: 20,
    shadowColor: '#52006A',
  },
  imgSty: {
    width: '100%',
    height: windowHeight * 0.35,
    marginVertical: 10,
    borderRadius: BORDER_RADIUS,
  }
});
