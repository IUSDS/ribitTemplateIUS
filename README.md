🚤 Ribit Boats - Official Website
Show Image.
Show Image
Show Image
Show Image

Precision-engineered aluminum RIBs built for strength, speed, and adventure. Unmatched durability, cutting-edge design, and performance you can trust.


📋 Table of Contents

Overview
Features
Tech Stack
Getting Started

Prerequisites
Installation
Running Locally


Deployment
Project Structure
Contributing
Contact
License


🎯 Overview
The Ribit Boats website showcases our premium line of rigid inflatable boats (RIBs) with an interactive 3D customization platform. Users can explore different boat models, customize colors and materials, and preview their selections in real-time before making a purchase.
Key Highlights:

🎨 Interactive 3D boat customizer with real-time previews
📱 Fully responsive design for all devices
⚡ Optimized performance with Next.js and static generation
🎭 Smooth animations and modern UI/UX


✨ Features
Core Functionality

3D Boat Customizer - Interactive Three.js-powered customization with multiple models and stripe options
Model Explorer - Browse classic and hybrid boat variants with detailed specifications
Real-time Preview - See your customization changes instantly in 3D
Responsive Design - Seamless experience across desktop, tablet, and mobile devices
Performance Optimized - Fast loading with Next.js SSR and image optimization

User Experience

Modern, clean interface with intuitive navigation
Smooth animations and transitions
High-quality 3D rendering
Easy-to-use color and material pickers
Detailed boat specifications and features


🛠️ Tech Stack
Frontend

Framework: Next.js 14+ - React framework with SSR and SSG
UI Library: React 18+ - Component-based architecture
Styling: Tailwind CSS - Utility-first CSS framework
3D Graphics: Three.js / React Three Fiber - WebGL rendering

Development Tools

Language: TypeScript / JavaScript
Package Manager: npm / yarn / pnpm
Version Control: Git / GitHub
Deployment: Vercel


🚀 Getting Started
Prerequisites
Ensure you have the following installed:

Node.js (v18.0.0 or higher)
npm / yarn / pnpm
Git

Installation

Clone the repository

bash   git clone https://github.com/<your-username>/ribit-boats-website.git
   cd ribit-boats-website

Install dependencies

bash   npm install
   # or
   yarn install
   # or
   pnpm install

Set up environment variables
Create a .env.local file in the root directory:

env   NEXT_PUBLIC_API_URL=your_api_url
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   # Add other environment variables as needed
Running Locally
Development mode:
bashnpm run dev
# or
yarn dev
# or
pnpm dev
Open http://localhost:3000 in your browser to see the result.
Production build:
bashnpm run build
npm run start
Run tests:
bashnpm run test
Lint code:
bashnpm run lint

🌐 Deployment
Production
The production site is automatically deployed to ribitboats.com via Vercel when changes are pushed to the main branch.
Staging
The staging environment at staging-ribitboats.vercel.app is used for testing new features before production deployment.
Deploy to Vercel
Show Image

Push your code to GitHub
Import your repository in Vercel
Configure environment variables
Deploy automatically on every push


📁 Project Structure
ribit-boats-website/
├── public/              # Static assets (images, fonts, etc.)
├── src/
│   ├── app/            # Next.js app directory (pages & routing)
│   ├── components/     # React components
│   │   ├── ui/        # Reusable UI components
│   │   ├── 3d/        # Three.js 3D components
│   │   └── layout/    # Layout components
│   ├── styles/        # Global styles and Tailwind config
│   ├── lib/           # Utility functions and helpers
│   ├── hooks/         # Custom React hooks
│   └── types/         # TypeScript type definitions
├── .env.local         # Environment variables (not in repo)
├── next.config.js     # Next.js configuration
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Project dependencies

🤝 Contributing
We welcome contributions! Here's how you can help:

Fork the repository
Create a feature branch

bash   git checkout -b feature/amazing-feature

Commit your changes

bash   git commit -m 'Add some amazing feature'

Push to the branch

bash   git push origin feature/amazing-feature

Open a Pull Request

Development Guidelines

Follow the existing code style
Write clear commit messages
Add tests for new features
Update documentation as needed
Test thoroughly before submitting PR


📞 Contact
Ribit Boats
📍 Locations:

Westchester, New York
Fort Lauderdale, Florida

📧 Email: sales@ribitboats.com
📱 Phone: (833) 742-2628
🌐 Website: www.ribitboats.com

📄 License
This project is proprietary and confidential. All rights reserved by Ribit Boats.
For licensing inquiries, please contact us at sales@ribitboats.com

🙏 Acknowledgments

Built with Next.js
3D rendering powered by Three.js
Deployed on Vercel
Styled with Tailwind CSS


<div align="center">
  <strong>⭐ Star this repo if you find it helpful!</strong>
  <br>
  Made with ❤️ by the Ribit Boats Team
</div>