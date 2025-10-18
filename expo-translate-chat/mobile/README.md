# Mobile Chat Application with Automatic Translation

This project is a mobile chat application built using Expo and React Native, designed to facilitate real-time communication between users speaking different languages. The application utilizes Socket.IO for real-time messaging and integrates a translation API for automatic message translation.

## Features

- **Real-time Messaging**: Users can send and receive messages instantly using Socket.IO.
- **Automatic Translation**: Messages are automatically translated between different languages using a translation API.
- **User Authentication**: Users can log in to access the chat functionality.
- **Responsive Design**: The application is designed to work on various mobile devices.

## Project Structure

The project is organized into two main directories: `mobile` for the client-side application and `server` for the backend.

### Mobile Directory

- **App.tsx**: Main entry point for the mobile application.
- **app.json**: Configuration settings for the Expo application.
- **package.json**: Lists dependencies and scripts for the mobile application.
- **tsconfig.json**: TypeScript configuration for the mobile application.
- **babel.config.js**: Babel configuration settings.
- **src/screens**: Contains screen components for the application.
  - **ChatScreen.tsx**: Chat interface component.
  - **LoginScreen.tsx**: User authentication component.
- **src/components**: Contains reusable components.
  - **MessageBubble.tsx**: Displays individual chat messages.
  - **InputBar.tsx**: Input field for sending messages.
- **src/hooks**: Custom hooks for the application.
  - **useSocket.ts**: Manages Socket.IO connection.
- **src/services**: Services for external API interactions.
  - **translation.ts**: Functions for message translation.
- **src/context**: Context for managing authentication state.
  - **AuthContext.tsx**: Provides authentication state and functions.
- **src/types**: TypeScript interfaces and types.
  - **index.ts**: Exports types used throughout the application.

### Server Directory

- **src/index.ts**: Entry point for the Node.js backend.
- **src/sockets**: Socket.IO event handling.
  - **chat.ts**: Handles chat-related events.
- **src/services**: Services for backend functionality.
  - **translator.ts**: Functions for translation requests.
- **src/types**: TypeScript interfaces and types for the server.
  - **index.ts**: Exports types used in the server application.

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd expo-translate-chat
   ```

2. **Install Mobile Dependencies**: 
   ```
   cd mobile
   npm install
   ```

3. **Install Server Dependencies**: 
   ```
   cd ../server
   npm install
   ```

4. **Run the Server**: 
   ```
   npm start
   ```

5. **Run the Mobile Application**: 
   ```
   cd ../mobile
   npm start
   ```

6. **Open the App**: Use the Expo Go app on your mobile device to scan the QR code and open the application.

## Usage

- Users can log in using their credentials.
- Once logged in, users can start chatting with others.
- Messages sent will be automatically translated to the recipient's language.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.