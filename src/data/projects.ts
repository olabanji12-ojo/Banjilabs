export interface Project {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  posterUrl: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'the-lonely-child',
    title: 'The Lonely Child',
    category: 'Animated Storytelling',
    videoUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/v1798276347/byf8k3jd5perhsiou0f8.mp4',
    posterUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/so_2,w_720,q_auto,f_auto/v1798276347/byf8k3jd5perhsiou0f8.jpg',
  },
  {
    id: 'understanding-our-parents',
    title: 'Understanding Our Parents',
    category: 'Animated Storytelling',
    videoUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/v1798276312/h5qvs6fjxx6tvomtu2e7.mp4',
    posterUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/so_2,w_720,q_auto,f_auto/v1798276312/h5qvs6fjxx6tvomtu2e7.jpg',
  },
  {
    id: 'christmas-video',
    title: 'Christmas Video',
    category: 'Creative Video Production',
    videoUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/v1798276340/vuq1jqw8agfowibjssu1.mp4',
    posterUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/so_2,w_720,q_auto,f_auto/v1798276340/vuq1jqw8agfowibjssu1.jpg',
  },
  {
    id: 'advert-1',
    title: 'Advert 1',
    category: 'Motion Graphics',
    videoUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/v1798276314/vp0q1ibi65cl1d3g7byg.mp4',
    posterUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/so_2,w_720,q_auto,f_auto/v1798276314/vp0q1ibi65cl1d3g7byg.jpg',
  },
  {
    id: 'advert-2',
    title: 'Advert 2',
    category: 'Motion Graphics',
    videoUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/v1798276318/rvf00zfurfm5knsukgp4.mp4',
    posterUrl:
      'https://res.cloudinary.com/dhgkmjnvl/video/upload/so_2,w_720,q_auto,f_auto/v1798276318/rvf00zfurfm5knsukgp4.jpg',
  },
];
