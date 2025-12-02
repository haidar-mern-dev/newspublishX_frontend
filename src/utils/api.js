import client from './client';
import serverClient from './serverClient';

const api = {
  static: {
    loginForm() {
      return client.get(`/json/loginForm.json`);
    },
    createFilterForm() {
      return client.get(`/json/createFilterForm.json`);
    },
    createDrawerFilterForm() {
      return client.get(`/json/createDrawerFilterForm.json`);
    },
    prepareStoryForm() {
      return client.get(`/json/prepareStoryForm.json`);
      // return client.get(`/json/addNewAd.json`)
    },
  },
  stories: {
    storiesListNavigation() {
      return client.get(`https://np-api.newspublish.org/api/menu/items`);
    },
    storyNavigation(storyId) {
      return serverClient.get(`/story_left_panel/story_left_panel_items`, {
        params: { story_id: storyId }
      });
    },
    storiesList(filters) {
      return client.post('https://np-api.newspublish.org/api/stories', filters);
    },
    storiesTabs() {
      return client.get(`/json/storiesTabs.json`);
    },
    storiesFilters() {
      // return client.get(`/json/storiesFilters.json`)
      return client.get(
        `https://np-api.newspublish.org/api/filters/story_filters`
      );
    },
    createStory(formData) {
      let updatedFormData = { ...formData };
      // if(formData?.channel_id) {
      //     updatedFormData.channel_id = formData.channel_id[0];
      // };
      return client.post(
        `https://np-api.newspublish.org/api/stories/create_new_story`,
        updatedFormData
      );
    },
    getStoryInfo(story_id) {
      return client.get(
        `https://np-api.newspublish.org/api/stories/story_summary_data`,
        {
          params: {
            story_id: story_id,
          },
        }
      );
    },
    filters: {
      updateOrder(order) {
        return client.post(
          'https://np-api.newspublish.org/api/filters/reorder_filters',
          {
            filter_ids: order,
          }
        );
      },
      deleteFilter(filter_id) {
        return client.post(
          'https://np-api.newspublish.org/api/filters/delete_story_filter',
          {
            filter_id: filter_id,
          }
        );
      },
    },
  },
  helpers: {
    getApi(apiUrl, options = { method: 'GET' }) {
      let requestOptions = {
        url: apiUrl,
        method: options.method,
      };
      return client(requestOptions);
    },
    getServerApi(apiUrl, options = { method: 'GET' }) {
      const url = new URL(apiUrl);

      // Construct requestOptions object

      // Handle GET request parameters
      if (options.data && options.method === 'GET') {
        Object.keys(options.data).forEach((key) => {
          const value = options.data[key];
          // Check if the value is an array
          if (Array.isArray(value)) {
            // Append each array element individually to the query params
            value.forEach((val) => url.searchParams.append(`${key}[]`, val));
          } else {
            url.searchParams.append(key, value);
          }
        });
      }

      let requestOptions = {
        url: url.toString(), // Ensure this is a string URL
        method: options.method,
        headers: {
          Accept: 'application/json',
          ...options.headers, // Merge with any custom headers passed in options
        },
      };
      // Handle POST or other methods with a body
      if (options.data && options.method !== 'GET') {
        requestOptions.data = options.data;
        requestOptions.headers['Content-Type'] = 'application/json';
      }
      return client(requestOptions);
    },
  },
  menus: {
    getMenuItems() {
      return client.get(`api/menu/items`);
    },
    getMenuItemForm() {
      return client.get(`/json/menuItemForm.json`);
    },
  },
  filters: {
    getFilters() {
      return client.get(
        `https://np-api.newspublish.org/api/filters/story_filters`
      );
    },
    getFiltersForm() {
      return client.get(`/json/createFilterForm.json`);
    },
  },
};

export default api;
