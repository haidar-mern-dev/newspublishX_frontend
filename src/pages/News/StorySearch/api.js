import { endPoints } from '../../../api/endpoints';
import { postApiCall } from '../../../api/methods';

const dummyData = {
  news: [
    {
      id: 1,
      name: 'Breaking News',
      status: 'available',
      title: 'Omain Air Officially Launches Muscat - Manchester Route',
      details:
        'Muscat, May 1 (ONA) --- Sayyid Haitham bin Tariq al-Said, Minister of Heritage and Culture, Chairman of the Board of Directors of the National Records and Archives Authority (NRAA) inaugurated the NRAA Secure Document Destruction Laboratory. Sayyid Haitham said in a statement: "This laboratory, which opens today, comes as an integral part of the work of NRAA. It works on destroying documents and disposing of them in a modern manner, after coordination with various governmental bodies. The laboratory plays its role in destroying documents between NRAA and various ministries an..."',
      date: '01 May 2023 19:50',
      author: 'Root Admin',
      wordCount: 239,
      language: 'ONA_English',
    },
    {
      id: 2,
      name: 'Daily Update',
      status: 'added',
      title: 'Omain Air Officially Launches Muscat - Manchester Route',
      details:
        'Muscat, May 1 (ONA) --- Sayyid Haitham bin Tariq al-Said, Minister of Heritage and Culture, Chairman of the Board of Directors of the National Records and Archives Authority (NRAA) inaugurated the NRAA Secure Document Destruction Laboratory. Sayyid Haitham said in a statement: "This laboratory, which opens today, comes as an integral part of the work of NRAA. It works on destroying documents and disposing of them in a modern manner, after coordination with various governmental bodies. The laboratory plays its role in destroying documents between NRAA and various ministries an..."',
      date: '01 May 2023 19:50',
      author: 'Root Admin',
      wordCount: 239,
      language: 'ONA_English',
    },
  ],
  pixabay: [
    {
      id: 1,
      name: 'Image.jpg',
      thumbnail: 'https://placehold.co/500x500',
      status: 'available',
    },
    {
      id: 2,
      name: 'Picture.png',
      thumbnail: 'https://placehold.co/500x500',
      status: 'added',
    },
  ],
  youtube: [
    {
      id: 1,
      name: 'Video.mp4',
      thumbnail: 'https://placehold.co/500x500',
      status: 'available',
    },
    {
      id: 2,
      name: 'Clip.avi',
      thumbnail: 'https://placehold.co/500x500',
      status: 'added',
    },
  ],
  dailymotion: [
    {
      id: 1,
      name: 'DMVideo.mp4',
      thumbnail: 'https://placehold.co/500x500',
      status: 'available',
    },
    {
      id: 2,
      name: 'DMClip.avi',
      thumbnail: 'https://placehold.co/500x500',
      status: 'added',
    },
  ],
  events: [
    { id: 1, name: 'Conference', status: 'available' },
    { id: 2, name: 'Meetup', status: 'added' },
  ],
  archive: [
    { id: 1, name: 'Old Document', status: 'available' },
    { id: 2, name: 'Historical Record', status: 'added' },
  ],
};

export default dummyData;

export const fetchNews = async (query) => {
  // Replace with your actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        dummyData.news.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 1000);
  });
};

export const fetchPixabay = async (query) => {
  const payload = {
    provider: 'Pixabay',
    search_term: 'car',
    page: 1,
  };

  try {
    const data = postApiCall(endPoints.stories.storiesImages, payload);
    return data;
  } catch (error) {
    console.error(error);
  }
};

export const fetchYouTube = async (query) => {
  // Replace with your actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        dummyData.youtube.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 1000);
  });
};

export const fetchDailymotion = async (query) => {
  // Replace with your actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        dummyData.dailymotion.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 1000);
  });
};

export const fetchEvents = async (query) => {
  // Replace with your actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        dummyData.events.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 1000);
  });
};

export const fetchArchive = async (query) => {
  // Replace with your actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        dummyData.archive.filter((item) =>
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }, 1000);
  });
};
