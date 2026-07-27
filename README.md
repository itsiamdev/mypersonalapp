# Personal Portfolio App

A React Native + Expo project for a personal developer portfolio.

## Description

This mobile portfolio app is built with React Native and Expo. It includes screens for:

- Home
- Projects
- Skills
- Blog
- Certifications
- Contact

The app uses a tab bar navigation as well as stack navigation for article pages.

## Technologies

- Expo
- React Native
- React Navigation
- Expo Vector Icons
- React Native Gesture Handler

## Installation

1. Clone the repository:
   ```bash
   git clone <URL_REPOSITORY>
   cd mypersonalapp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the App

- For development with Expo:
  ```bash
  npm start
  ```
- For Android:
  ```bash
  npm run android
  ```
- For iOS:
  ```bash
  npm run ios
  ```
- For web:
  ```bash
  npm run web
  ```

## File Structure

- `App.jsx` - the main React Native app entry point
- `index.js` - registers the main Expo component
- `screens/` - app screens
- `assets/` - icons and images used in the app

## Note

The app should be run through Expo to work correctly. If you encounter a white screen, clear the Expo cache with:

```bash
expo start -c
```

## License

This project is licensed under the MIT License.
