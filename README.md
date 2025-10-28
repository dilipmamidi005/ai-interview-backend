# AI Interview Backend

This project provides a backend service for the AI Interview Simulator, enabling the analysis of interview recordings and transcription of audio responses.

## Features

- **Recording Analysis**: Analyze audio recordings and provide feedback based on predefined criteria.
- **Transcription**: Convert audio recordings into text for further processing.
- **File Uploads**: Handle file uploads securely and efficiently.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- TypeScript

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ai-interview-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and configure your environment variables.

### Running the Application

To start the server, run:
```
npm start
```

The server will be running on `http://localhost:3000` by default.

### Testing

To run the tests, use:
```
npm test
```

### API Endpoints

- **POST /analyze**: Analyze the uploaded recording and return feedback.

## Directory Structure

- `src/`: Contains the source code for the application.
- `uploads/`: Directory for storing uploaded audio files.
- `tests/`: Contains unit tests for the application.
- `.env.example`: Example environment variables file.
- `Dockerfile`: Instructions for building a Docker image for the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.