# Expo Translate Chat Application

## Overview
The Expo Translate Chat application is a mobile chat application that enables real-time communication between users speaking different languages. It utilizes Socket.IO for real-time messaging and a translation API for automatic message translation.

## Features
- Real-time chat functionality using Socket.IO
- Automatic translation of messages between different languages
- User authentication and management
- Intuitive user interface for chatting

## Project Structure
```
expo-translate-chat
├── mobile                # Mobile application code
│   ├── App.tsx          # Main entry point for the mobile app
│   ├── app.json         # Expo configuration
│   ├── package.json      # Mobile app dependencies
│   ├── tsconfig.json     # TypeScript configuration for mobile
│   ├── babel.config.js    # Babel configuration
│   ├── src               # Source code for mobile app
│   │   ├── screens       # Screen components
│   │   │   ├── ChatScreen.tsx
│   │   │   └── LoginScreen.tsx
│   │   ├── components    # Reusable components
│   │   │   ├── MessageBubble.tsx
│   │   │   └── InputBar.tsx
│   │   ├── hooks         # Custom hooks
│   │   │   └── useSocket.ts
│   │   ├── services      # Service functions
│   │   │   └── translation.ts
│   │   ├── context       # Context API for state management
│   │   │   └── AuthContext.tsx
│   │   └── types         # TypeScript types and interfaces
│   │       └── index.ts
│   └── README.md        # Documentation for the mobile app
├── server                # Server application code
│   ├── src               # Source code for server
│   │   ├── index.ts      # Main entry point for the server
│   │   ├── sockets       # Socket.IO event handling
│   │   │   └── chat.ts
│   │   ├── services      # Service functions for translation
│   │   │   └── translator.ts
│   │   └── types         # TypeScript types and interfaces for server
│   │       └── index.ts
│   ├── package.json      # Server app dependencies
│   ├── tsconfig.json     # TypeScript configuration for server
│   └── README.md        # Documentation for the server app
├── package.json          # Root configuration for the project
├── tsconfig.json         # Root TypeScript configuration
└── README.md            # Overall documentation for the project
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- Expo CLI
- A code editor (e.g., Visual Studio Code)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd expo-translate-chat
   ```

2. Install dependencies for the mobile application:
   ```
   cd mobile
   npm install
   ```

3. Install dependencies for the server application:
   ```
   cd ../server
   npm install
   ```

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the mobile application:
   ```
   cd mobile
   npm start
   ```

3. Use the Expo Go app on your mobile device to scan the QR code and run the application.

## Usage
- Users can log in and start chatting in their preferred languages.
- Messages will be automatically translated to the recipient's language.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.