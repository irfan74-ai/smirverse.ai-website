# SMIR.AI

## Overview
An advanced AI chatbot web application that provides natural conversation capabilities with configurable reasoning and response techniques. The application features a modern 3D-inspired chat interface with realistic depth effects, dynamic shadows, rich gradient colors, and voice interaction capabilities.

## Core Features

### Promotional Landing Page
- Sleek, futuristic 3D design promotional landing page highlighting key features
- Autoplaying demo video section above the fold showing the chatbot in action with subtle 3D transitions and animated gradients
- Feature Highlights section with cards displaying icons for voice chat, analytics, data export, AI reasoning, and guest trial features
- User Testimonials or Chat Examples section showcasing real conversation snippets
- Call-to-Action button linking directly to the main chatbot interface
- Footer with SMIR.AI branding and social media placeholders
- Responsive design maintaining visual consistency with existing 3D gradient theme
- Smooth navigation between landing page and main chat application

### Chat Interface
- Real-time messaging interface with 3D-inspired conversation bubbles featuring realistic depth effects and dynamic shadows
- Rich gradient color schemes throughout the interface with smooth animations
- Message history display with glowing message highlights and smooth transition effects
- Context awareness that maintains conversation continuity
- Fast response times with animated loading indicators
- Automatic scrolling to latest messages with fluid animations
- Voice chat functionality allowing users to send voice input and receive spoken AI responses

### AI Configuration Settings
- Reasoning depth adjustment (shallow, moderate, deep)
- Creativity level control (conservative, balanced, creative)
- Conversational style selection (formal, casual, friendly, professional)
- Settings panel with smooth transition effects and 3D visual elements

### Export and Analytics Features
- Chat export options to download conversations as PDF or JSON files
- Basic analytics dashboard showing message counts, session durations, and user engagement metrics
- Analytics data stored locally and visible only to the user

### Guest Trial Mode
- Limited-time guest access allowing new users to chat without login
- Trial session management with usage tracking
- Smooth transition prompts for user registration after trial expires

### User Interface
- Modern 3D-inspired design with realistic depth effects and dynamic shadows
- Rich gradient colors and smooth animations throughout all interface elements
- Fluid animations for message transitions, panel slides, and user interactions
- Responsive layout optimized for desktop and mobile devices
- Clear visual distinction between user and AI messages with enhanced styling
- Animated settings toggle/panel for AI configuration options

### Downloadable Package
- Complete application package available as downloadable ZIP file
- Package includes all backend Motoko canister code
- Package includes all frontend React application code
- Package includes all generated assets and icons
- Package includes deployment configuration files
- ZIP download functionality accessible from the application interface

## Backend Requirements

### Data Storage
- Chat conversation history for each session and registered users
- User preference settings for AI configuration
- Session management for maintaining conversation context
- Guest trial session tracking and usage limits
- Analytics data for message counts, session durations, and engagement metrics
- Export request processing and file generation

### Voice Processing
- Voice input processing and transcription capabilities
- Text-to-speech conversion for AI responses
- Audio file handling and temporary storage

### External API Integration
- Placeholder integration structure for external language model APIs
- Support for connecting to Claude and Gemini-style AI services
- Voice processing API integration for speech-to-text and text-to-speech
- Error handling for API failures and rate limiting
- Response processing and formatting

### Package Generation
- Generate complete application ZIP package on demand
- Include all backend canister source code files
- Include all frontend React application files
- Include all generated assets and configuration files
- Serve downloadable ZIP file through backend endpoint

### Core Operations
- Process incoming chat messages (text and voice)
- Maintain conversation context and history
- Apply user-configured settings to AI responses
- Handle API communication with external language models and voice services
- Store and retrieve conversation sessions
- Manage user preferences and settings
- Generate and serve exported chat files (PDF/JSON)
- Track and store analytics data locally
- Manage guest trial sessions and usage limits
- Process voice input and generate spoken responses
- Create and serve downloadable application package

## Technical Considerations
- All active chat state and real-time interactions handled in frontend
- Backend stores persistent conversation history, user settings, and analytics
- API calls to external language models and voice services routed through backend for security
- Session-based conversation management for both registered users and guests
- Voice processing handled through backend APIs with frontend audio capture
- Export file generation processed in backend with frontend download triggers
- Application package generation handled by backend with complete source code inclusion
- App content language: English

## Deployment Requirements
- Deploy application to production environment with custom domain smirverse.ai as the primary public production domain
- Configure proper domain mapping and SSL certificates for secure access at smirverse.ai
- Ensure all features are fully functional in production environment under the custom domain
- Set up production-ready hosting infrastructure with domain configuration
- Generate and provide public production deployment link at smirverse.ai accessible to everyone
- Configure DNS settings and domain routing for seamless access via smirverse.ai
