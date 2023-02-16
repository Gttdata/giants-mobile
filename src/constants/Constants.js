import { Dimensions } from "react-native";

const BORDER_RADIUS = 8;
// const BASE_URL = 'https://699c-2405-201-1011-1028-f557-7693-4319-2c27.in.ngrok.io/';
// const BASE_URL = 'https://giantsdemo.uvtechsoft.com:8928/';  //demo
// const BASE_URL = 'http://giants.uvtechsoft.com:8927/';  //live
const BASE_URL = 'https://memberportal.giantsinternational.org:8929/';  // new Domain live
// const BASE_URL= 'http://192.168.29.188:4480/';192.168.29.196
// const BASE_URL = '192.168.29.104 4480/';
// const BASE_URL = '192.168.29.196:4480/'; 
const PRIMARY_COLOR = '#FF4B4B';
const SECONDARY_COLOR = '#FF7A7A';
const BOX_BORDER_COLOR= '#D9D9D9';

const PRIMARY_TEXT_COLOR = '#2E2E2E';
const SECONDARY_TEXT_COLOR = '#828282';
const TIRNARY_TEXT_COLOR = '#707070';
const PLACEHOLDER_TEXT_COLOR = '#828282';

const SHIMMERING_HIGHLITER = '#ffeded'


// const APIKEY = 'pkrLPJOEb8jm1s8BugCa7B5DVaslvTUM';    //demo
// const APPLICATION_KEY = 'EdodCfyQwy11XCDd';    //demo

const APIKEY = 'uEasCQeYxENglqc9uiHQ5xRvjB73PtSi';  //live
const APPLICATION_KEY = 'JCuYZ9tY949LohRi'; //live

const {width, height} = Dimensions.get('screen');
const deviceWidth = width;
const deviceHeight = height;
const PAGE_SIZE = 6;

const Colors = {
    light: {backgroundColor: '#fff', text: '#000'},
    dark: {backgroundColor: '#000', text: '#fff'}
}

export {BORDER_RADIUS, BASE_URL, PRIMARY_COLOR, SECONDARY_COLOR, BOX_BORDER_COLOR, SHIMMERING_HIGHLITER, APIKEY, APPLICATION_KEY, deviceWidth , deviceHeight, PAGE_SIZE, PRIMARY_TEXT_COLOR, SECONDARY_TEXT_COLOR, TIRNARY_TEXT_COLOR, PLACEHOLDER_TEXT_COLOR, Colors};