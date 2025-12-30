# Resume Upload Page

A responsive resume upload page built with React, matching the Figma design specifications.

## Features

- Two-column responsive layout (stacks on mobile)
- Drag and drop file upload functionality
- Click to upload file picker
- Progress indicator with 4 steps
- Modern UI with smooth transitions
- Matches design specifications exactly

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add the cat illustration image:
   - Place `cat-illustration.png` in the `src/assets/` directory
   - The image should be approximately 300px wide and maintain its aspect ratio

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── App.js                 # Main app component
├── App.css                # App styles
├── components/
│   ├── UploadPage.js      # Main upload page component
│   ├── UploadPage.css     # Upload page styles
│   ├── DropZone.js        # File upload drop zone component
│   ├── DropZone.css       # Drop zone styles
│   ├── ProgressIndicator.js  # Progress indicator component
│   └── ProgressIndicator.css # Progress indicator styles
└── assets/
    └── cat-illustration.png  # Cat illustration (add your image here)
```

## Design Specifications

### Colors
- Primary Blue: #1B5AFF
- Light Blue (drop zone): #F2FAFF
- Drop zone border: #0538BB
- Progress bar: #85A7FF
- White card: #FFFFFF
- Page background: #F5F5F5

### Typography
- Font: Inter, sans-serif
- Button text: 24px
- Title: 32px (bold)
- Subtitle: 28px (bold)
- Description: 16px

## Functionality

- **Drag & Drop**: Drag files onto the drop zone to upload
- **Click to Upload**: Click the drop zone to open file picker
- **File Display**: After upload, the filename is displayed
- **Responsive**: Layout adapts to mobile screens (< 768px)

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

