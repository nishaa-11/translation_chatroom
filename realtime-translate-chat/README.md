# Real-Time Translate Chat Application

This project is a real-time chat application that provides language translation between users. It features a minimal user interface with a sky blue and white color scheme, allowing users to communicate seamlessly across different languages.

## Features

- Real-time messaging using WebSockets
- Language translation for messages
- User-friendly interface with a clean design
- Language selection for personalized translation

## Project Structure

```
realtime-translate-chat
├── src
│   ├── server
│   │   ├── index.ts
│   │   ├── controllers
│   │   │   └── chatController.ts
│   │   ├── routes
│   │   │   └── api.ts
│   │   ├── sockets
│   │   │   └── socket.ts
│   │   ├── services
│   │   │   └── translationService.ts
│   │   └── utils
│   │       └── languageUtils.ts
│   ├── client
│   │   ├── index.tsx
│   │   ├── App.tsx
│   │   ├── components
│   │   │   ├── ChatRoom.tsx
│   │   │   ├── MessageList.tsx
│   │   │   ├── MessageItem.tsx
│   │   │   ├── MessageInput.tsx
│   │   │   └── LanguageSelector.tsx
│   │   ├── hooks
│   │   │   └── useSocket.ts
│   │   ├── api
│   │   │   └── translate.ts
│   │   └── styles
│   │       ├── variables.css
│   │       └── global.css
│   └── types
│       └── index.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── Dockerfile
├── .env.example
├── .gitignore
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd realtime-translate-chat
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

## Running the Application

To start the server and client, run:
```
npm run dev
```

## Usage

- Open your browser and navigate to `http://localhost:3000` to access the chat application.
- Select your preferred language using the Language Selector.
- Start chatting with other users in real-time!

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.