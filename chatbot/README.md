# Cybersecurity Umbrella Chatbot

A modern, interactive React-based chatbot for the Cybersecurity Umbrella website that provides users with quick access to information about products, services, contact details, and company addresses.

## 🚀 Features

- **Interactive Chat Interface**: Clean and modern chat UI with smooth animations
- **Quick Access Buttons**: Pre-defined buttons for instant access to:
  - **Products**: CXO MAP, CXO RISK, CXO TRAINING, SOC CENTRAL
  - **Services**: Advisory & Assurance, Assessment & Review, Automation & Development, Cyber-SOC, Training & Awareness
  - **Address**: Company locations in Canada and India
  - **Contact**: Phone numbers and email addresses
  - **Support**: Customer support information
- **Auto-Scroll Functionality**: Automatically scrolls to show output when any option is clicked
- **Smooth Animations**: Slide-down animations for response messages
- **Message History**: All conversations are saved with timestamps
- **Text Input**: Custom message input for user queries
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Minimizable Widget**: Chat widget can be minimized and reopened

## 📋 Prerequisites

- **Node.js** (version 14 or higher)
- **npm** or **yarn** package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/savanidhruv8/website_chatbot.git
   cd website_chatbot/chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🎯 Running the Application

### Development Mode

To start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port)

### Production Build

To create a production build:
```bash
npm run build
```

The build files will be generated in the `dist` folder.

### Preview Production Build

To preview the production build locally:
```bash
npm run preview
```

## 📁 Project Structure

```
chatbot/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Application entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation
```

## 🎨 Customization

### Updating Content

The static content for each button can be customized in the `App.jsx` file in the `staticContent` object:

```javascript
const staticContent = {
  product: { ... },
  address: { ... },
  services: { ... },
  support: { ... }
};
```

### Styling

- Main styles: `src/App.css`
- Global styles: `src/index.css`
- Color scheme can be modified in CSS variables or directly in the stylesheet

## 🔧 Technologies Used

- **React 19.2.0** - UI library
- **Vite 7.1.12** - Build tool and dev server
- **CSS3** - Styling with animations and transitions

## ✨ Recent Updates

- ✅ Added auto-scroll functionality when clicking menu options
- ✅ Implemented smooth slide-down animations for responses
- ✅ Enhanced user experience with centered scrolling
- ✅ Improved response visibility and interaction

## 📦 Deployment

The chatbot can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions or deploy manually
- **Any Static Host**: Upload the `dist` folder contents

## 🔗 Repository

GitHub: [https://github.com/savanidhruv8/website_chatbot](https://github.com/savanidhruv8/website_chatbot)

## 📝 License

ISC

## 👥 Author

Cybersecurity Umbrella

---

**Note**: Make sure to exclude `node_modules` and `dist` folders from version control. A `.gitignore` file is included in the root directory.
