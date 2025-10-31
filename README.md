# TikTok-Style Video App MVP

A fully functional TikTok-style short-video app built with Next.js, featuring vertical scroll feed, auto-play videos, and real-time local analytics tracking.

## Features

### Main Feed (/)
- Vertical, full-screen scrollable video feed with snap scrolling
- Auto-play videos when visible in viewport
- Pause videos when scrolled off-screen
- TikTok-style UI with:
  - Bottom-left user info (username, caption, sound)
  - Right-side engagement buttons (like, comment, share)
  - Live engagement counters
- Real-time analytics tracking:
  - Video dwell time
  - Scroll velocity
  - Scroll depth
  - User engagements

### Analytics Dashboard (/dashboard)
- Summary statistics cards
- Interactive charts:
  - Dwell time distribution (Bar chart)
  - Engagement breakdown (Doughnut chart)
  - Scroll velocity trends (Line chart)
  - Video performance (Horizontal bar)
- Per-video metrics table
- Data persistence via localStorage
- Reset analytics functionality

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Heroicons
- **Storage**: localStorage (client-side)

## Project Structure

```
tiktok-mvp/
├── app/
│   ├── page.tsx                    # Main video feed
│   ├── dashboard/
│   │   └── page.tsx               # Analytics dashboard
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── VideoCard.tsx              # Individual video component
│   ├── VideoFeed.tsx              # Feed container
│   ├── EngagementButtons.tsx     # Like/comment/share buttons
│   └── VideoInfo.tsx              # Bottom overlay
├── store/
│   └── analyticsStore.ts          # Zustand analytics store
├── utils/
│   ├── tracking.ts                # Analytics utilities
│   └── localStorage.ts            # Storage helpers
├── data/
│   └── videos.ts                  # Mock video data
├── hooks/
│   ├── useVideoTracking.ts        # Video visibility tracking
│   └── useScrollTracking.ts       # Scroll metrics tracking
└── types/
    └── index.ts                   # TypeScript types
```

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. **Main Feed**: Scroll through videos vertically. Videos auto-play when in view.
2. **Engagement**: Click like, comment, or share buttons to track interactions.
3. **Dashboard**: Click the chart icon (bottom-right) to view analytics.
4. **Reset Data**: Use the "Reset Data" button on the dashboard to clear all metrics.

## How It Works

### Video Tracking
- Uses `IntersectionObserver` to detect when videos enter/exit viewport
- Tracks dwell time (how long video is visible)
- Records view count per video

### Scroll Tracking
- Monitors scroll events to calculate velocity (px/second)
- Tracks cumulative scroll depth (total distance scrolled)
- Debounced updates for performance

### Analytics Storage
- All metrics stored in Zustand store
- Auto-saved to localStorage every 3 seconds
- Persists across browser sessions
- No backend required

### Engagement Tracking
- Captures clicks on like, comment, share buttons
- Updates local counters immediately
- Records all interactions in analytics store

## Customization

### Adding More Videos
Edit `data/videos.ts` and add more video objects:

```typescript
{
  id: 'unique-id',
  url: 'video-url.mp4',
  username: 'username',
  caption: 'Your caption here',
  sound: 'Sound name',
  initialLikes: 1000,
  initialComments: 50,
  initialShares: 25,
}
```

### Changing Colors
Update TailwindCSS config in `tailwind.config.ts`:

```typescript
colors: {
  'tiktok-pink': '#FE2C55',  // Main accent color
  'tiktok-cyan': '#00F2EA',  // Secondary color
}
```

### Modifying Analytics
Update tracking logic in `store/analyticsStore.ts` and add new metrics to `types/index.ts`.

## Performance Tips

- Videos are loaded lazily by the browser
- Scroll tracking is debounced to reduce CPU usage
- Analytics are batched and saved every 3 seconds
- Use `playsInline` and `muted` attributes for better mobile support

## Browser Support

- Chrome/Edge: Full support
- Safari: Full support (iOS/macOS)
- Firefox: Full support

## Known Limitations

- No server-side rendering for video components (client-only)
- Analytics data stored only in browser localStorage
- Video hosting requires CORS-enabled servers
- Mobile browsers may limit auto-play (requires user interaction)

## Future Enhancements

- [ ] Add video upload functionality
- [ ] Implement comments modal
- [ ] Add user profiles
- [ ] Create video search/filter
- [ ] Add dark/light mode toggle
- [ ] Implement video recording
- [ ] Add more chart types
- [ ] Export analytics as CSV

## License

MIT

## Credits

Built with Next.js, Zustand, Chart.js, and TailwindCSS.
