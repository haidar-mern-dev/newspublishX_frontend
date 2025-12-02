import serverClient from './serverClient';

const serverApi = {
  auth: {
    login(formValues) {
      return serverClient.post(`auth/login`, formValues).data;
      // return serverClient.get(`json/login.json`)
    },
  },
  stories: {
    storiesListNavigation() {
      return serverClient.get(`/js../stories-listNavigation.json`).data;
    },
    storyNavigation(storyId) {
      return serverClient.get(`story_left_panel/story_left_panel_items`, {
        params: { story_id: storyId }
      }).data;
    },
    storiesList(filters) {
      return serverClient.post('/stories', filters).data;
    },
    storiesTabs() {
      return serverClient.get(`/json/storiesTabs.json`).data;
    },
    storiesFilters() {
      // return serverClient.get(`/json/storiesFilters.json`)
      return serverClient.get(`/filters/story_filters`).data;
    },
    createStory(formData) {
      let updatedFormData = { ...formData };

      return serverClient.post(`/stories/create_new_story`, updatedFormData).data;
    },
    getStoryInfo(story_id) {
      return serverClient.get(`/stories/story_summary_data`, {
        params: {
          story_id: story_id,
        },
      });
    },
    filters: {
      updateOrder(order) {
        return serverClient.post('/filters/reorder_filters', {
          filter_ids: order,
        }).data;
      },
      deleteFilter(filter_id) {
        return serverClient.post('/filters/delete_story_filter', {
          filter_id: filter_id,
        }).data;
      },
    },
  },
  helpers: {
    getApi(apiUrl, options = { method: 'GET' }) {
      let requestOptions = {
        url: apiUrl,
        method: options.method,
      };
      return serverClient(requestOptions).data;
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
      return serverClient(requestOptions).data;
    },
    postApi(apiUrl, options) {
      let requestOptions = {
        url: apiUrl,
        method: options.method,
        data: options.data,
      };
      return serverClient(requestOptions).data;
    },
  },
  menus: {
    getMenuItems() {
      return serverClient.get(`/api/menu/items`).data;
    },
    getMenuItemForm() {
      return serverClient.get(`/json/menuItemForm.json`).data;
    },
  },
  filters: {
    getFilters() {
      return serverClient.get(`/filters/story_filters`).data;
    },
    getFiltersForm() {
      return serverClient.get(`/json/createFilterForm.json`).data;
    },
  },
};

export default serverApi;
