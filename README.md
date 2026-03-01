# Social Memories UI (社会的記憶)

A beautiful map-based social journaling application **UI-only demo** where users can share personal memories by placing pins on a map. Built with Flutter for mobile and web platforms.

## Features

### UI Components Only
- **Authentication UI**: User registration and login screens (visual only)
- **Map-Based Memory Display**: Static map with location pins
- **Memory Cards**: Visual representation of memory posts
- **Social UI**: Like, comment, and follow buttons (visual only)
- **Feed View**: Browse recent memories from demo data
- **Profile UI**: User profile with stats and memories

### Technical Features
- **Cross-Platform**: Works on both mobile (Android/iOS) and web
- **Static Demo**: No backend functionality - pure UI demonstration
- **Location Display**: OpenStreetMap integration for visual map
- **Mock Data**: Pre-populated sample content
- **Responsive Design**: Ghibli-inspired UI with soft pastel colors

## Tech Stack

- **Frontend**: Flutter with Dart
- **Maps**: flutter_map with OpenStreetMap (display only)
- **UI**: Custom Ghibli-inspired theme
- **State**: No state management - static UI only

## Project Structure

```
lib/
├── models/           # Data models (for UI structure only)
├── services/         # Mock services (no real functionality)
├── providers/        # Removed - no state management
├── screens/          # UI screens (static demo)
├── widgets/          # Reusable UI components
├── theme/            # App theme and styling
└── utils/            # Utility functions
```

## Getting Started

### Prerequisites
- Flutter SDK (>=3.10.0)

### Setup

1. **Clone repository**
   ```bash
   git clone https://github.com/teakaiii/socialmediaappui.git
   cd socialmediaappui
   ```

2. **Install dependencies**
   ```bash
   flutter pub get
   ```

3. **Run the app**
   ```bash
   # For web
   flutter run -d chrome

   # For Android
   flutter run -d android

   # For iOS
   flutter run -d ios
   ```

## UI Design

The app features a Ghibli-inspired design with:
- **Color Palette**: Soft greens, sky blues, cream backgrounds
- **Components**: Rounded cards, gentle shadows, clean layouts
- **Typography**: Clean, minimal text styling
- **Animations**: Smooth transitions and micro-interactions

## Key Screens

1. **UI Demo Screen**: Main screen showing all UI components
2. **Map Preview**: Static map with sample memory pins
3. **Memory Cards**: Visual representation of social posts
4. **User Profile**: Demo profile with stats and information
5. **Bottom Navigation**: Visual navigation preview

## Important Notes

⚠️ **This is a UI-only demonstration**
- No backend functionality
- No data persistence
- No real user authentication
- No actual social features
- All data is mock/demo data

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Create an issue in the repository
- Check the documentation
- Review existing issues for solutions
