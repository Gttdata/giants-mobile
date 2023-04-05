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
        {
          elevation: 9,
          //   shadowColor: '#1890ff',
          shadowColor: '#000',
          width: '100%',
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: BORDER_RADIUS,
        },
        sty,
      ]}>
      <Text style={styles.title}>{item.TITLE}</Text>
      <Text style={styles.desc}>{item.DESCRIPTION}</Text>

      {item.ATTACHMENT != '' ? (
        <TouchableOpacity
          onPress={() => {
            setImgIsVisible({visible: true, data: [{uri: item.ATTACHMENT}]});
          }}>
          <Image
            source={{uri: item.ATTACHMENT}}
            style={{
              width: '100%',
              height: windowHeight * 0.35,
              marginVertical: 10,
              borderRadius: BORDER_RADIUS,
            }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      ) : null}

      <Text style={styles.sender}>Sender: {item.NOTIFY_SENDER_NAME}</Text>
      <Text style={styles.time}>
        {moment(item.CREATED_MODIFIED_DATE).format('DD MMM YYYY, h:mm A')}
      </Text>
    </Animated.View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  title: {fontFamily: 'Poppins-Bold', color: PRIMARY_TEXT_COLOR, fontSize: 12},
  desc: {
    fontFamily: 'Poppins-SemiBold',
    color: SECONDARY_TEXT_COLOR,
    fontSize: 10,
  },
  sender: {
    fontFamily: 'Poppins-Regular',
    color: TIRNARY_TEXT_COLOR,
    fontSize: 10,
    textTransform: 'capitalize',
    textAlign: 'right',
  },
  time: {
    fontFamily: 'Poppins-Medium',
    color: TIRNARY_TEXT_COLOR,
    fontSize: 11,
    textAlign: 'right',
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
});
