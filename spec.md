# ChatWave

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full mobile-style UI prototype for a messaging app called ChatWave
- ChatWave logo (generated image)
- Bottom navigation with 4 tabs: Chats, Status, Calls, Settings
- Chats screen: list of conversations with avatar, name, last message, timestamp, unread badge
- Chat screen: message bubbles (sent/received), emoji button, voice message button, attachment button, send button, message input
- Status/Stories screen: horizontal story circles at top, list of recent status updates below
- Calls screen: list of recent voice and video calls with call type icons
- Settings screen: profile section, theme toggle (light/dark), app preferences
- Light mode and dark mode support
- Blue-to-teal gradient brand colors
- Mock data for all screens (no real backend messaging)

### Modify
- None

### Remove
- None

## Implementation Plan
1. Set up backend with basic user/session support
2. Build mobile-constrained layout (max-width container simulating phone)
3. Implement bottom navigation with 4 tabs
4. Build Chats list screen with mock conversations
5. Build Chat detail screen with message bubbles and input bar
6. Build Status/Stories screen
7. Build Calls screen
8. Build Settings screen with dark mode toggle
9. Apply ChatWave branding: blue-to-teal gradient, logo, rounded elements, soft shadows
10. Ensure smooth transitions between screens
