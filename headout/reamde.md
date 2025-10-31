# Chat Application Challenge

## Overview
In this coding challenge, you’ll build a chat application in React Native (using RN Web on CodeSandbox). The app should display a stream of incoming messages and allow the user to send their own.

## Time Allocation
You have 60 minutes to complete this challenge. Focus on the core functionality in the suggested order before adding extra features or polish.

## Core Requirements (Priority Order)

### 1. Message Rendering
- Display sender name, message text, and timestamp.
- Render messages in a scrollable list with proper ordering.
- Differentiate between "me" and other users.

### 2. Real-Time Message Stream
- Complete the createMessageStream utility (stub provided).
- Stream should emit random messages from mockUsers at random intervals (2–5 seconds).
- Integrate stream updates into the chat UI.

### 3. User Input & Sending Messages
- Add an input field + send button for sending messages.
- User messages should appear instantly in the chat thread.

### 4. Collapse older messages
- Once the messages are out of viewport, collpase them and add a button to uncollpase them.
- All the old comments out of the viewport should be collapsed by default. 

## Technical Requirements

### Architecture Considerations:
- Component reusability and maintainability
- Separation of presentation and business logic
- Scalable state management approach
- Memory efficiency for large comment trees

## Getting Started
The project includes boilerplate with three main files:
* src/screens/ChatScreen.tsx: Implement the chat UI here.
* src/data/mockUsers.ts: Provided mock users.
* src/utils/createMessageStream.ts: Boilerplate for the async stream — you must complete this file.

Good luck!