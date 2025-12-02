import { configureStore } from '@reduxjs/toolkit';
import authReducer from 'store/reducers/authReducer';
import commonReducer from 'store/reducers/commonReducer';
import digitalBuilderReducer from 'store/reducers/digitalBuilderReducer';
import dropdownReducer from 'store/reducers/dropdownReducer';
import listReducer from 'store/reducers/listReducer';
import storiesMediaReducer from 'store/reducers/storiesMediaReducer';
import storiesReducer from 'store/reducers/storiesReducer';
import userReducer from 'store/reducers/userReducer';
import filtersReducer from './reducers/filtersReducer';
import languageReducer from './reducers/languageReducer';
import pageTrackerReducer from './reducers/pageTrackerReducer';
import quizzesReportsReducer from './reducers/quizzesReportsReducer';
import storyArchiveReducer from './reducers/storyArchiveReducer';
import userManagementAddEditReducer from './reducers/userManagementAddEditReducer';

const store = configureStore({
  reducer: {
    auth: authReducer,
    storiesMedia: storiesMediaReducer,
    common: commonReducer,
    storiesState: storiesReducer,
    digitalBuilder: digitalBuilderReducer,
    list: listReducer,
    dropdown: dropdownReducer,
    user: userReducer,
    userManagementAddEdit: userManagementAddEditReducer,
    filters: filtersReducer,
    language: languageReducer,
    storyArchive: storyArchiveReducer,
    pageTracker: pageTrackerReducer,
    quizzesReports: quizzesReportsReducer,
  },
  devTools: true, // Redux DevTools enabled by default in development
});

export default store;
