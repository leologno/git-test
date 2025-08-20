# VideoTube - YouTube Clone

A modern YouTube-like video streaming application built with React, TypeScript, and modern web technologies.

## Features

✨ **Core Features:**
- 🎥 Video player with controls
- 🔍 Search functionality
- 📱 Responsive design
- 🎨 YouTube-like UI/UX
- 📝 Comments system
- 📊 Video metadata (views, likes, etc.)
- 👤 Channel information
- 🔄 Related videos
- 📱 Mobile-friendly interface

✨ **Technical Features:**
- ⚡ React 18 with TypeScript
- 🎯 Component-based architecture
- 🎨 Custom CSS styling
- 📱 Responsive grid layout
- 🔄 React Router for navigation
- 🎭 Lucide React icons
- 📊 Mock data simulation

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header/          # Top navigation bar
│   ├── Sidebar/         # Left navigation menu
│   ├── VideoCard/       # Video thumbnail cards
│   ├── VideoPlayer/     # Video player component
│   └── Comments/        # Comments section
├── pages/               # Page components
│   ├── Home/           # Home page with video grid
│   └── Watch/          # Video watch page
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── data/               # Mock data
└── App.tsx             # Main application component
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd youtube-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (irreversible)

## Usage

### Navigation
- **Home Page**: Browse videos in a responsive grid layout
- **Search**: Use the search bar in the header to find videos
- **Sidebar**: Navigate between different categories
- **Video Player**: Click on any video to watch it

### Features Demo
- **Responsive Design**: Resize your browser to see mobile/tablet layouts
- **Search**: Try searching for keywords like "React", "cooking", or "music"
- **Comments**: View and add comments on video pages
- **Related Videos**: See suggested videos while watching

## Components Overview

### Header Component
- Logo and branding
- Search functionality
- User menu icons
- Mobile-responsive design

### Sidebar Component
- Navigation menu
- Category selection
- Collapsible design
- Mobile-friendly

### VideoCard Component
- Video thumbnails
- Title and metadata
- Channel information
- Hover effects

### VideoPlayer Component
- HTML5 video player
- Video information
- Action buttons (like, share, etc.)
- Channel subscription

### Comments Component
- Comment display
- Add new comments
- User avatars
- Interaction buttons

## Mock Data

The application uses mock data to simulate:
- Video information and metadata
- Channel details
- User comments
- View counts and statistics

## Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full sidebar and grid layout
- **Tablet**: Adapted sidebar and responsive grid
- **Mobile**: Collapsed navigation and single-column layout

## Future Enhancements

Potential features to add:
- 🔐 User authentication
- 💾 Video upload functionality
- 🔔 Notifications system
- 📊 Analytics dashboard
- 🎵 Playlist management
- 💬 Live chat
- 🌙 Dark mode theme
- 🔄 Infinite scroll
- 📱 Progressive Web App (PWA)

## Technologies Used

- **Frontend**: React 18, TypeScript
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: Custom CSS with modern practices
- **Build Tool**: Create React App
- **Package Manager**: npm

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes.

---

**Note**: This is a demo application using mock data. For a production version, you would need to integrate with a real video streaming backend, user authentication system, and content management system.