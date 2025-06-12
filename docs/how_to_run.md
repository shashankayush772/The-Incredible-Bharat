# How to Run The Incredible Bharat Application

This guide provides step-by-step instructions for running the application for your presentation.

## Prerequisites

Before starting, make sure you have:
- Node.js installed on your computer
- A terminal or command prompt
- The project files downloaded to your computer

## Step 1: Open a Terminal or Command Prompt

- On Windows: Press `Win + R`, type `cmd` and press Enter
- On Mac: Press `Command + Space`, type `terminal` and press Enter

## Step 2: Navigate to the Project Directory

Use the `cd` command to navigate to the project directory:

```
cd path/to/koron
```

Replace `path/to/koron` with the actual path where the project is located on your computer.

## Step 3: Install Dependencies

Run the following command to install all the required packages:

```
npm install
```

This might take a few minutes as it downloads and installs all the necessary libraries.

## Step 4: Start the Application

There are two ways to start the application:

### Option 1: Start Both Frontend and Backend Together

Run:

```
node start-app.js
```

This will start both the backend server on port 5000 and the frontend development server on port 3000.

### Option 2: Start Frontend and Backend Separately

If you want to start them separately (in two different terminal windows):

For the backend:
```
npm run server
```

For the frontend:
```
npm start
```

## Step 5: Access the Application

Once the servers are running, open a web browser and go to:

```
http://localhost:3000
```

You should now see the homepage of The Incredible Bharat application.

## Step 6: Demo Features During Presentation

Here's a suggested flow for demonstrating the application:

1. **Show the Homepage**: Explain the main features and the purpose of the application
2. **Register a New User**: Go to the Register page and create a new account
3. **Log In**: Use the credentials you just created to log in
4. **Book a Flight**: Navigate to the Flights page and make a sample booking
5. **Book a Hotel**: Navigate to the Hotels page and make a sample booking
6. **Try the AI Advisor**: Go to the AI Advisor page and ask a question about travel in India
7. **Submit a Contact Form**: Fill out and submit the contact form

## Troubleshooting

If you encounter any issues:

### Application Won't Start

- Make sure you're in the correct directory
- Check if Node.js is installed by running `node --version`
- Try running `npm install` again to ensure all dependencies are installed

### Backend Server Error

- Check if port 5000 is already in use by another application
- Look for error messages in the terminal where you started the server
- Make sure the database file is not corrupted

### Frontend Server Error

- Check if port 3000 is already in use by another application
- Look for error messages in the terminal where you started the frontend
- Try clearing your browser cache or using an incognito/private window

### AI Advisor Not Working

- Make sure you have set up the Gemini API key in the .env file
- Check the browser console for any error messages
- The application has fallback responses if the API fails, so it should still show something

## Ending the Application

When you're done with the presentation, you can stop the servers by:

1. Going to the terminal window where the servers are running
2. Pressing `Ctrl + C` (on both Windows and Mac)
3. Confirming by pressing `Y` if prompted

## Additional Notes for Presentation

- Have the application already running before the presentation starts
- Practice the demo flow a few times to ensure smooth navigation
- Be prepared to explain what's happening at each step
- If something doesn't work during the presentation, stay calm and explain what should happen