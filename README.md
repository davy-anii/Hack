# 🚀 HackIntake

<div align="center">

![HackIntake Logo](./assets/icon.png)

**Modern Mobile App for Hackathon Problem Statement Management**

[![Expo](https://img.shields.io/badge/Expo-~54.0.22-000020?style=for-the-badge&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.81.5-61DAFB?style=for-the-badge&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-12.5.0-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com)

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Architecture](#-architecture) • [Contributing](#-contributing)

</div>

---

## 📖 About

HackIntake is a comprehensive mobile application designed to streamline the complete hackathon lifecycle - from participant registration to project submission and approval. Built with React Native and Expo, it provides an intuitive interface for participants, mentors, and organizers to collaborate effectively with real-time updates and QR code-based verification.

### 🎯 Key Highlights

- 📱 **Cross-Platform**: Works seamlessly on iOS and Android
- 🎨 **Modern UI**: Beautiful animations and professional design
- 🌓 **Theme Support**: Dark and light mode for comfortable viewing
- 🌍 **Multi-Language**: Support for multiple languages
- 🔐 **Secure Authentication**: Firebase-powered authentication with role-based access
- 📊 **Real-time Updates**: Live dashboard with instant Firebase sync
- 🤖 **AI Integration**: AI-powered problem statement generation
- 📲 **QR Code System**: Participant verification and registration via QR codes
- 🔄 **Complete Workflow**: Participant → Mentor → Organizer approval chain
- 💾 **Cloud Database**: Firebase Firestore for persistent data storage

---

## ✨ Features

### 👥 Role-Based Access & Workflow

#### 🎯 Participant Features
- **Personal QR Code**: Auto-generated QR code for hackathon verification
- **Registration Status Tracking**: Real-time status updates (Registered → Verified → Selected)
- **Project Submissions**: Submit completed projects with descriptions and attachments
- **Mentor Visibility**: Submissions automatically visible to assigned mentors
- **Status Monitoring**: Track submission status through the approval workflow
- **Browse Problems**: View all problem statements by category
- **Profile Management**: Update skills, team info, and contact details
- **Shareable QR**: Share QR code for easy organizer verification
- **Filter & Search**: Filter by difficulty, category, and urgency
- **Real-time Sync**: Instant updates on approval/rejection

#### 🛡️ Mentor Features
- **Submission Review**: Access all participant submissions for assigned problems
- **Approval Workflow**: Approve or reject submissions with detailed feedback
- **Feedback System**: Provide constructive feedback on submissions
- **Scoring**: Rate submissions for organizer review
- **Auto-Forwarding**: Approved submissions automatically sent to organizers
- **Dashboard Analytics**: View pending reviews and approval statistics
- **Problem Assignment**: Self-assign to review specific problem statements
- **Real-time Updates**: Live notification of new submissions
- **Batch Operations**: Review multiple submissions efficiently
- **Highlight Top Picks**: Mark exceptional submissions

#### ⭐ Organizer Features
- **Complete Dashboard**: Statistics for approvals, verified participants, and selections
- **QR Code Scanner**: Built-in camera scanner for participant verification
- **Participant Management**: 
  - View all registered participants
  - Verify participant attendance via QR scan
  - Select/reject participants for the hackathon
  - View participant details (team, skills, contact)
  - Real-time status updates
- **Approval Management**:
  - Review mentor-approved submissions
  - Final approve/reject with feedback and scores
  - View mentor feedback before final decision
  - Track approval workflow completion
- **Analytics Dashboard**: Comprehensive statistics and insights
- **Pull-to-Refresh**: Manual data synchronization
- **Full Administrative Access**: Manage all aspects of the platform
- **Real-time Monitoring**: Live view of all platform activity

### 🎨 UI/UX Features

- **Animated Screens**: Smooth page transitions with floating shapes and shimmer effects
- **Professional Design**: Clean, modern interface with professional color schemes
- **Dark Mode**: Fully optimized dark and light themes
- **Responsive Layout**: Adapts to different screen sizes
- **Role-Specific Navigation**: Conditional tabs based on user role
- **Interactive Cards**: Engaging card designs with status badges
- **Color-Coded Status**: Visual indicators for submission/registration status
- **QR Code Display**: Beautiful QR code presentation with participant info
- **Camera Overlay**: Professional QR scanner with corner guides

### 🔧 Technical Features

- **State Management**: Zustand for efficient state handling
- **Firebase Integration**:
  - **Firestore Collections**: users, problems, submissions, approvals, registrations
  - **Real-time Listeners**: Live data synchronization across all roles
  - **Cloud Storage**: Secure file and image storage
  - **Authentication**: Email/password with role management
- **QR Code System**:
  - **Generation**: react-native-qrcode-svg for participant QR codes
  - **Scanning**: expo-camera for organizer verification
  - **Encoding**: Secure participant ID encoding
- **Form Validation**: React Hook Form with Yup schemas
- **Secure Storage**: Expo Secure Store for sensitive data
- **Document Picker**: Upload attachments and documents
- **Image Picker**: Upload images for problem statements
- **Camera Permissions**: Managed camera access for QR scanning
- **Development Build**: Custom native modules with expo-dev-client

---

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hackintake.git
   cd HackIntake
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Authentication (Email/Password)
   - Create a Firestore database with collections:
     - `users` - User profiles with roles
     - `problems` - Problem statements
     - `submissions` - Participant project submissions
     - `approvals` - Mentor approval records
     - `registrations` - Participant QR registrations
   - Enable Cloud Storage for file uploads
   - Add `google-services.json` to project root (for Android)
   - Create `src/firebase/config.js` with your credentials:
   ```javascript
   import { initializeApp } from "firebase/app";
   import { getAuth } from "firebase/auth";
   import { getFirestore } from "firebase/firestore";
   import { getStorage } from "firebase/storage";

   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-auth-domain",
     projectId: "your-project-id",
     storageBucket: "your-storage-bucket",
     messagingSenderId: "your-messaging-sender-id",
     appId: "your-app-id"
   };

   const app = initializeApp(firebaseConfig);
   export const auth = getAuth(app);
   export const db = getFirestore(app);
   export const storage = getStorage(app);
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on your device**
   
   **Option A: Development Build (Recommended - Full Features)**
   ```bash
   # Build APK with EAS
   npx eas build --platform android --profile preview
   
   # Download and install APK on Android device
   # Then scan QR code to connect
   ```
   
   **Option B: Expo Go (Quick Test - Limited Features)**
   ```bash
   # Press 's' in terminal to switch to Expo Go mode
   # Scan QR code with Expo Go app
   # Note: QR scanner won't work in Expo Go
   ```

---

## 🚀 Usage

### First Time Setup

1. **Launch the app** and you'll see the animated welcome screen
2. **Sign up** or **Login** with your email and password
3. **Select your role**: Participant, Mentor, or Organizer
4. **Complete your profile** with necessary details (name, organization, skills)
5. Your role is saved to Firebase and determines your app experience

### Complete Workflow: Participant → Mentor → Organizer

#### Step 1: Participant Registration & Submission

1. **Auto-Registration**: 
   - Navigate to "My QR" tab
   - App automatically registers you with Firebase
   - Your unique QR code is generated instantly

2. **QR Code Display**:
   - View your personal QR code
   - Check registration status (Registered/Verified/Selected/Rejected)
   - Share QR code with organizers

3. **Project Submission**:
   - Go to Dashboard → Submit Problem
   - Fill in project details:
     - Problem title and description
     - Category (AI/ML, Web Dev, Mobile, etc.)
     - Difficulty level
     - Tags and attachments
   - Submit for mentor review
   - Status: "Submitted" → Visible to mentor

#### Step 2: Mentor Review

1. **Access Mentor Panel** from bottom navigation
2. **View Submissions**:
   - See all participant submissions for your assigned problems
   - Filter by status (Pending/Approved/Rejected)
   - View participant details and project description

3. **Review & Approve**:
   - Open submission details
   - Provide constructive feedback
   - Assign a score (1-10)
   - **Approve** → Submission forwarded to organizer
   - **Reject** → Participant notified with feedback

4. **Real-time Updates**: 
   - Dashboard shows pending review count
   - Instant notification of new submissions

#### Step 3: Organizer Final Approval

1. **Dashboard Overview**:
   - View statistics (pending approvals, verified participants, selections)
   - Monitor overall hackathon progress

2. **Participant Verification**:
   - Navigate to "Participants" tab
   - Click "Scan QR Code" button
   - Scan participant's QR code
   - Verify participant identity
   - Update status to "Verified"

3. **Participant Selection**:
   - View all registered participants
   - Review participant details (team, skills)
   - **Select** → Marks participant as selected for hackathon
   - **Reject** → Notifies participant of rejection

4. **Final Submission Approval**:
   - Navigate to "Approvals" tab
   - View all mentor-approved submissions
   - Review mentor feedback and scores
   - **Approve** → Project officially accepted
   - **Reject** → Returns to participant with feedback

### For Participants

1. **My QR Tab**: 
   - View and share your QR code
   - Check registration status
   - See verification timestamp

2. **Dashboard**:
   - View overview statistics
   - Quick access to submit new problem
   - See recent activity

3. **Problems Tab**:
   - Browse all problem statements
   - Filter by category/difficulty
   - View details and save favorites

4. **Submit Problem**:
   - Create detailed problem description
   - Add attachments and images
   - Track submission through workflow

5. **Profile**:
   - Update personal information
   - Manage skills and team details
   - View submission history

### For Mentors

1. **Mentor Panel**:
   - Dashboard with pending count
   - List of all submissions assigned to you
   - Filter and search capabilities

2. **Review Process**:
   - Click on submission card
   - Read participant's problem statement
   - View attachments
   - Provide feedback
   - Approve/Reject decision

3. **Analytics**:
   - Total reviews completed
   - Approval rate statistics
   - Top contributors

### For Organizers

1. **Organizer Dashboard**:
   - Three key statistics cards
   - Quick action buttons
   - Real-time data sync

2. **QR Scanner**:
   - Built-in camera view
   - Corner guides for alignment
   - Instant verification
   - Rescan capability

3. **Participant Management**:
   - Complete list of registrations
   - View participant details in modal
   - Select/reject actions
   - Status color coding

4. **Approval Pipeline**:
   - Mentor-approved submissions queue
   - Final review and decision
   - Batch operations support

5. **Pull-to-Refresh**:
   - Swipe down to reload data
   - Manual sync option

---

## 🏗️ Architecture

### Project Structure

```
HackIntake/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── PageAnimation.tsx
│   │   ├── ProblemCard.tsx
│   │   ├── WelcomeModal.tsx
│   │   ├── QRCodeGenerator.tsx      # QR code display component
│   │   ├── QRScanner.tsx            # Camera-based QR scanner
│   │   └── TabTransition.tsx
│   ├── screens/            # Application screens
│   │   ├── AIGeneratorScreen.tsx
│   │   ├── AISupportScreen.tsx
│   │   ├── AuthScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── MentorPanelScreen.tsx
│   │   ├── OrganizerDashboardScreen.tsx  # NEW: Organizer control panel
│   │   ├── ParticipantQRScreen.tsx       # NEW: Participant QR display
│   │   ├── ProblemDetailScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── ProblemsStatementScreen.tsx
│   │   ├── RoleSelectionScreen.tsx
│   │   ├── SubmitProblemScreen.tsx
│   │   ├── TeamViewScreen.tsx
│   │   └── WelcomeScreen.tsx
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx         # Role-based conditional tabs
│   ├── firebase/           # Firebase services
│   │   ├── config.js               # Firebase initialization
│   │   ├── init.ts
│   │   └── firebaseService.ts      # NEW: Complete CRUD operations
│   ├── store/             # State management (Zustand)
│   │   └── appStore.ts
│   ├── utils/             # Utilities and helpers
│   │   ├── ThemeContext.tsx
│   │   ├── LanguageContext.tsx
│   │   ├── aiHelper.ts
│   │   ├── googleAuth.ts
│   │   └── sampleData.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts               # Extended with new interfaces
│   └── dataconnect-generated/     # Firebase Data Connect SDK
├── assets/                # Images, fonts, icons
├── docs/                  # Documentation
│   ├── ROLE_WORKFLOW_IMPLEMENTATION.md
│   ├── QUICK_START_GUIDE.md
│   └── AI_SUPPORT_FEATURE.md
├── app.json              # Expo configuration
├── eas.json              # EAS Build configuration
├── google-services.json  # Firebase Android config
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

### Tech Stack

#### Frontend
- **React Native 0.81.5** - Mobile framework
- **Expo SDK 54** - Development platform
- **TypeScript 5.9.2** - Type safety
- **React Navigation 7.x** - Navigation library
- **Zustand 5.0.8** - State management
- **React Hook Form** - Form handling
- **Yup** - Schema validation
- **NativeWind/Tailwind** - Styling

#### Backend & Services
- **Firebase Authentication 12.5.0** - User authentication with role management
- **Cloud Firestore** - Real-time NoSQL database
  - Collections: users, problems, submissions, approvals, registrations
  - Real-time listeners for live updates
  - Compound queries and filtering
- **Firebase Storage** - File and image storage
- **Firebase Data Connect** - GraphQL API layer

#### QR Code & Camera
- **react-native-qrcode-svg 6.3.20** - QR code generation
- **expo-camera 17.0.9** - Camera access for QR scanning
- **expo-barcode-scanner 13.0.1** - Barcode detection
- **react-native-svg 15.12.1** - SVG rendering

#### UI/UX Libraries
- **Expo Linear Gradient** - Beautiful gradients
- **Expo Vector Icons** - Comprehensive icon library
- **Animated API** - Smooth animations
- **expo-image-picker** - Image uploads
- **expo-document-picker** - Document uploads
- **expo-secure-store** - Encrypted storage
- **expo-dev-client 6.0.17** - Custom development builds

#### Build & Deployment
- **EAS Build** - Cloud-based APK/IPA generation
- **Expo Updates** - Over-the-air updates
- **Android SDK 36** - Android compilation
- **Gradle** - Android build system

---

## 🎨 Color Scheme

### Dark Mode
- Background: `#0A0E27`
- Card Background: `#1E293B`
- Primary: `#2563EB`
- Accent: `#60A5FA`
- Text Primary: `#000000` (Headings), `#FFFFFF` (Content)
- Text Secondary: `#94A3B8`

### Light Mode
- Background: `#E0F2FE`
- Card Background: `#FFFFFF`
- Primary: `#0EA5E9`
- Accent: `#38BDF8`
- Text Primary: `#0C4A6E`
- Text Secondary: `#0369A1`

---

## 🎭 Animations

HackIntake features custom animations powered by React Native's Animated API:

- **Page Animations**: 5 floating circles with shimmer effects
- **Entrance Animations**: Fade and slide effects (500ms)
- **Glow Effects**: Pulsing gradients (3-second cycles)
- **Shimmer Sweeps**: Diagonal light effects (2.5s and 3.5s cycles)
- **Interactive Cards**: Scale and shadow animations on press

Each screen has unique color variants:
- Home: Blue theme
- Problems: Purple theme
- Mentor: Green theme
- AI Generator: Purple-pink theme
- Profile: Sky blue theme

---

## 🌍 Multi-Language Support

Currently supported languages:
- English (Default)
- Spanish
- French
- German
- Hindi

Add more languages in `src/utils/LanguageContext.tsx`

---

## 🔐 Security Features

- **Firebase Authentication**: Secure email/password authentication
- **Role-Based Access Control (RBAC)**: Firestore security rules enforce role permissions
- **Encrypted Storage**: Expo Secure Store for sensitive local data
- **QR Code Security**: Unique participant IDs encoded in QR codes
- **Input Validation**: Client-side and server-side validation
- **Protected Routes**: Role-specific screen access
- **Session Management**: Automatic token refresh
- **Firestore Rules**: Database-level security for all collections
- **Camera Permissions**: User-granted access for QR scanning
- **Data Sanitization**: XSS protection on user inputs

---

## 🔄 Firebase Database Structure

### Collections

#### `users`
```javascript
{
  uid: string,
  email: string,
  name: string,
  role: 'participant' | 'mentor' | 'organizer',
  organization?: string,
  expertise?: string[],
  skills?: string[],
  bio?: string,
  createdAt: Timestamp,
  registeredAt?: Timestamp,
  qrCode?: string
}
```

#### `problems`
```javascript
{
  id: string,
  title: string,
  description: string,
  category: string,
  difficulty: string,
  tags: string[],
  createdBy: string,
  createdAt: Timestamp,
  status: 'pending' | 'approved' | 'rejected'
}
```

#### `submissions`
```javascript
{
  id: string,
  problemId: string,
  participantId: string,
  participantName: string,
  description: string,
  attachments?: string[],
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected',
  mentorId?: string,
  mentorFeedback?: string,
  submittedAt: Timestamp,
  reviewedAt?: Timestamp
}
```

#### `approvals`
```javascript
{
  id: string,
  submissionId: string,
  participantId: string,
  participantName: string,
  mentorId: string,
  mentorName: string,
  mentorFeedback: string,
  mentorScore?: number,
  status: 'pending' | 'approved' | 'rejected',
  organizerFeedback?: string,
  organizerScore?: number,
  createdAt: Timestamp,
  reviewedAt?: Timestamp
}
```

#### `registrations`
```javascript
{
  id: string,
  userId: string,
  userName: string,
  email: string,
  team?: string,
  skills?: string[],
  contact?: string,
  qrCode: string,
  status: 'registered' | 'verified' | 'selected' | 'rejected',
  registeredAt: Timestamp,
  verifiedAt?: Timestamp,
  verifiedBy?: string
}
```

---

## � Building & Deployment

### Development Build (Full Features)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login

# Configure build
eas build:configure

# Build for Android (APK)
eas build --platform android --profile preview

# Build for iOS
eas build --platform ios --profile preview
```

### Download Pre-built APK

Latest build available at:
```
https://expo.dev/accounts/[your-account]/projects/HackIntake/builds
```

### Local Build (Requires Android SDK)

```bash
# Install dependencies
npm install

# Run expo doctor to check issues
npx expo-doctor

# Local Android build
eas build --platform android --profile preview --local
```

### Environment Requirements

- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **Expo CLI**: Latest version
- **Android SDK**: API 36 (for local builds)
- **JDK**: Version 17 (for local builds)
- **EAS CLI**: For cloud builds

---

## �📱 Screenshots

> Add your app screenshots here

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use functional components with hooks
- Maintain consistent code formatting (Prettier)
- Write meaningful commit messages
- Test on both iOS and Android
- Update documentation for new features
- Follow Firebase best practices for queries
- Implement proper error handling
- Use real-time listeners for live data
- Test QR code functionality on physical devices

### Code Style

```typescript
// Use proper TypeScript types
interface User {
  uid: string;
  email: string;
  role: 'participant' | 'mentor' | 'organizer';
}

// Use async/await for Firebase operations
const saveUser = async (user: User) => {
  try {
    await setDoc(doc(db, 'users', user.uid), user);
  } catch (error) {
    console.error('Error saving user:', error);
  }
};
```

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Device and OS information

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Project Lead**: HackIntake Team
- **Contributors**: [View all contributors](https://github.com/yourusername/hackintake/graphs/contributors)

---

## 📧 Contact

For questions or support, reach out to:
- **GitHub Repository**: [davy-anii/HACKLINTAKE](https://github.com/davy-anii/HACKLINTAKKE)
- **GitHub Issues**: [Create an issue](https://github.com/davy-anii/HACKLINTAKKE/issues)
- **EAS Project**: [View on Expo](https://expo.dev/accounts/devey_ankit/projects/HackIntake)

---

## 📚 Documentation

Additional documentation available in `/docs`:
- **ROLE_WORKFLOW_IMPLEMENTATION.md** - Complete technical workflow guide
- **QUICK_START_GUIDE.md** - Quick start for testing
- **AI_SUPPORT_FEATURE.md** - AI integration details
- **APK_BUILD_FIX.md** - APK build troubleshooting

---

## 🙏 Acknowledgments

- [Expo Team](https://expo.dev) for the amazing development platform and EAS Build
- [React Native Community](https://reactnative.dev) for the robust framework
- [Firebase](https://firebase.google.com) for backend services and real-time database
- [React Navigation](https://reactnavigation.org) for seamless navigation
- [Zustand](https://github.com/pmndrs/zustand) for simple state management
- All contributors and users of HackIntake

### Special Thanks

- **QR Code Libraries**: react-native-qrcode-svg and expo-camera teams
- **UI Inspiration**: Modern mobile app design patterns
- **Community Support**: Stack Overflow and GitHub discussions

---

## 🆕 Recent Updates (v1.0.0)

### November 2025
- ✅ **QR Code System**: Complete participant verification via QR codes
- ✅ **Role-Based Workflow**: Participant → Mentor → Organizer pipeline
- ✅ **Firebase Integration**: 5 Firestore collections with real-time sync
- ✅ **Organizer Dashboard**: Statistics, QR scanner, participant management
- ✅ **Participant QR Screen**: Personal QR display with status tracking
- ✅ **Camera Scanner**: Built-in QR scanner for organizers
- ✅ **Real-time Updates**: Live data synchronization across all roles
- ✅ **Development Build**: Custom APK with native modules
- ✅ **Approval Workflow**: Complete submission approval pipeline
- ✅ **Status Tracking**: Color-coded badges for all statuses
- ✅ **Enhanced Navigation**: Role-conditional tabs
- ✅ **Documentation**: Comprehensive guides and API docs

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] Push notifications for status updates
- [ ] Team collaboration features
- [ ] Chat system between roles
- [ ] Advanced analytics dashboard
- [ ] Export data to CSV/PDF
- [ ] Multi-hackathon support
- [ ] Leaderboard and rankings
- [ ] Integration with GitHub/GitLab
- [ ] Video submission support
- [ ] Live judging interface

---

<div align="center">

**Made with ❤️ by the HackIntake Team**

⭐ Star us on GitHub — it motivates us a lot!

</div>
