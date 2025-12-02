import { lazy } from 'react';

const NewspressCmsApiConfig = lazy(() => import('./apiTypes/NewspressCmsApiConfig'));
const TwitterApiConfig = lazy(() => import('./apiTypes/TwitterApiConfig'));
const FacebookApiConfig = lazy(() => import('./apiTypes/FacebookApiConfig'));
const WordpressApiConfig = lazy(() => import('./apiTypes/WordpressApiConfig'));
const VodApiConfig = lazy(() => import('./apiTypes/VodApiConfig'));
const InstagramApiConfig = lazy(() => import('./apiTypes/InstagramApiConfig'));
const GoogleApiConfig = lazy(() => import('./apiTypes/GoogleApiConfig'));
const SarmadyApiConfig = lazy(() => import('./apiTypes/SarmadyApiConfig'));
const SmsS3ApiConfig = lazy(() => import('./apiTypes/SmsS3ApiConfig'));
const DrupalApiConfig = lazy(() => import('./apiTypes/DrupalApiConfig'));
const GoogleLoginApiConfig = lazy(() => import('./apiTypes/GoogleLoginApiConfig'));
const VodManagerApiConfig = lazy(() => import('./apiTypes/VodManagerApiConfig'));
const CirApiConfig = lazy(() => import('./apiTypes/CirApiConfig'));
const MagnetApiConfig = lazy(() => import('./apiTypes/MagnetApiConfig'));
const MangoMoloApiConfig = lazy(() => import('./apiTypes/MangoMoloApiConfig'));
const ScoresApiConfig = lazy(() => import('./apiTypes/ScoresApiConfig'));
const LayoutWebsiteApiConfig = lazy(() => import('./apiTypes/LayoutWebsiteApiConfig'));
const AemApiConfig = lazy(() => import('./apiTypes/AemApiConfig'));
const OneSignalApiConfig = lazy(() => import('./apiTypes/OneSignalApiConfig'));
const WebsiteMenuManagementApiConfig = lazy(() => import('./apiTypes/WebsiteMenuManagementApiConfig'));
const OpenAiApiConfig = lazy(() => import('./apiTypes/OpenAiApiConfig'));
const StableDiffusionApiConfig = lazy(() => import('./apiTypes/StableDiffusionApiConfig'));
const JwpApiConfig = lazy(() => import('./apiTypes/JwpApiConfig'));
const CountryCityApiConfig = lazy(() => import('./apiTypes/CountryCityApiConfig'));
const UnsplashApiConfig = lazy(() => import('./apiTypes/UnsplashApiConfig'));
const PexelsApiConfig = lazy(() => import('./apiTypes/PexelsApiConfig'));
const YoutubeApiConfig = lazy(() => import('./apiTypes/YoutubeApiConfig'));
const AdfsApiConfig = lazy(() => import('./apiTypes/AdfsApiConfig'));
const PremiumReadApiConfig = lazy(() => import('./apiTypes/PremiumReadApiConfig'));
const CompassAiApiConfig = lazy(() => import('./apiTypes/CompassAiApiConfig'));
const PixabayApiConfig = lazy(() => import('./apiTypes/PixabayApiConfig'));

export const apiTypeComponents = {
  '1': NewspressCmsApiConfig,      // TYPE_NPCMS
  '2': TwitterApiConfig,           // TYPE_TWITTER
  '3': FacebookApiConfig,          // TYPE_FACEBOOK
  '4': WordpressApiConfig,         // TYPE_WORDPRESS
  '5': VodApiConfig,               // TYPE_VOD
  '6': InstagramApiConfig,         // TYPE_INSTAGRAM
  '7': GoogleApiConfig,            // TYPE_GOOGLE
  '8': SarmadyApiConfig,           // TYPE_SARMADY
  '9': SmsS3ApiConfig,             // TYPE_SMS_S3
  '10': DrupalApiConfig,           // TYPE_DRUPAL
  '11': GoogleLoginApiConfig,      // TYPE_GOOGLE_LOGIN
  '12': VodManagerApiConfig,       // TYPE_VOD_MANAGER
  '13': CirApiConfig,              // TYPE_CIR
  '14': MagnetApiConfig,           // TYPE_MAGNET
  '15': MangoMoloApiConfig,        // Mango_Molo
  '16': ScoresApiConfig,           // TYPE_SCORES_API
  '17': LayoutWebsiteApiConfig,    // TYPE_LAYOUT_WEBSITE_API
  '18': AemApiConfig,              // TYPE_AEM
  '19': OneSignalApiConfig,        // TYPE_OneSignal
  '20': WebsiteMenuManagementApiConfig, // WebsiteMenuManagement
  '21': OpenAiApiConfig,           // TYPE_OpenAI
  '22': StableDiffusionApiConfig,  // TYPE_StableDiffusion
  '23': JwpApiConfig,              // TYPE_JWP
  '24': CountryCityApiConfig,      // TYPE_CountryCity
  '25': UnsplashApiConfig,         // TYPE_Unsplash
  '26': PexelsApiConfig,           // TYPE_Pexels
  '27': YoutubeApiConfig,          // TYPE_Youtube
  '28': AdfsApiConfig,             // TYPE_ADFS
  '29': PremiumReadApiConfig,      // TYPE_PremiumRead
  '30': CompassAiApiConfig,        // TYPE_COMPASS_AI
  '60': PixabayApiConfig,          // TYPE_Pixabay
};


// Get the API type component for a given type
export const getApiTypeComponent = (apiType) => {
  return apiTypeComponents[apiType] || null;
};

// Get all available API types
export const getAvailableApiTypes = () => {
  return Object.keys(apiTypeComponents);
};

const skip = ['ac_name', 'ac_type', 'secretKey', 'ac_publication_id', 'ac_api_type', 'url', 'version'];

export const transformFormValues = (values) => {
  const transformed = {};
  Object.keys(values).forEach(key => {
    if (!skip.includes(key)) {
      transformed[key.toLowerCase()] = values[key];
    }
  });
  return transformed;
};