import { Video, Comment } from '../types';

export const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Building Modern Web Applications with React',
    description: 'Learn how to build scalable and maintainable web applications using React, TypeScript, and modern development practices.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=480&h=270&fit=crop',
    duration: '15:42',
    views: 125000,
    uploadDate: '2 days ago',
    channel: {
      id: 'tech-channel',
      name: 'Tech Academy',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      subscribers: 850000,
      verified: true
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '2',
    title: 'The Future of Artificial Intelligence',
    description: 'Exploring the latest developments in AI and machine learning technologies.',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=480&h=270&fit=crop',
    duration: '22:15',
    views: 342000,
    uploadDate: '1 week ago',
    channel: {
      id: 'ai-insights',
      name: 'AI Insights',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      subscribers: 1200000,
      verified: true
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
  },
  {
    id: '3',
    title: 'Cooking the Perfect Pasta',
    description: 'Master the art of cooking authentic Italian pasta with these professional tips and techniques.',
    thumbnail: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=480&h=270&fit=crop',
    duration: '8:30',
    views: 89000,
    uploadDate: '3 days ago',
    channel: {
      id: 'cooking-masters',
      name: 'Cooking Masters',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      subscribers: 650000,
      verified: false
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '4',
    title: 'Amazing Wildlife Photography Tips',
    description: 'Learn professional techniques for capturing stunning wildlife photographs in their natural habitat.',
    thumbnail: 'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=480&h=270&fit=crop',
    duration: '18:45',
    views: 156000,
    uploadDate: '5 days ago',
    channel: {
      id: 'nature-lens',
      name: 'Nature Lens',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      subscribers: 420000,
      verified: true
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '5',
    title: 'Space Exploration: Journey to Mars',
    description: 'Discover the latest missions and technologies that will take humanity to Mars.',
    thumbnail: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=480&h=270&fit=crop',
    duration: '25:12',
    views: 789000,
    uploadDate: '1 day ago',
    channel: {
      id: 'space-exploration',
      name: 'Space Explorer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      subscribers: 2100000,
      verified: true
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4'
  },
  {
    id: '6',
    title: 'Guitar Lessons for Beginners',
    description: 'Start your musical journey with these easy-to-follow guitar lessons for complete beginners.',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=480&h=270&fit=crop',
    duration: '12:20',
    views: 234000,
    uploadDate: '1 week ago',
    channel: {
      id: 'music-academy',
      name: 'Music Academy',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      subscribers: 890000,
      verified: false
    },
    url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  }
];

export const mockComments: Comment[] = [
  {
    id: '1',
    user: {
      name: 'John Smith',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Great tutorial! This really helped me understand the concepts better.',
    likes: 24,
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Could you make a follow-up video covering advanced topics?',
    likes: 12,
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    user: {
      name: 'Mike Davis',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face'
    },
    content: 'Thanks for sharing! The examples were very clear and easy to follow.',
    likes: 8,
    timestamp: '1 day ago'
  }
];