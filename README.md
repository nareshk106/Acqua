# 🌊 Aqua Explorer — Explore. Learn. Protect.

Aqua Explorer is an immersive, interactive 3D web experience designed to showcase the beauty and complexity of marine life. Built with modern web technologies, it allows users to dive deep into the ocean and explore various sea creatures in a stunning 3D environment.

![Aqua Explorer Preview](https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1200)

## ✨ Features

- **Immersive 3D Environment**: A fully rendered underwater scene using Three.js, featuring dynamic lighting, volumetric fog, and particle systems.
- **Interactive 3D Models**: High-quality 3D marine life models that users can rotate and inspect.
- **Glassmorphic UI**: A futuristic, high-end user interface with frosted glass effects and smooth transitions.
- **Detailed Species Data**: Comprehensive information about various marine species, including anatomy, habitat, and conservation status.
- **Dynamic Animations**: Fluid UI interactions and environmental animations powered by custom logic and GSAP-style transitions.
- **Responsive Design**: Optimized for various screen sizes to ensure a premium experience on all devices.

## 🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+)
- **3D Engine**: [Three.js](https://threejs.org/)
- **Styling**: Vanilla CSS3 (Custom properties, Flexbox/Grid, Glassmorphism)
- **External Assets**: Google Fonts (Inter, Orbitron, JetBrains Mono)

## 📁 Project Structure

```text
sealif/
├── 3d model/        # GLTF/GLB 3D assets for marine creatures
├── assets/          # Static images, textures, and icons
├── js/              # Core application logic
│   ├── animations.js # UI and environmental animation controllers
│   ├── app.js        # Main entry point and orchestration
│   ├── data.js       # Marine species database and content
│   ├── scene.js      # Three.js scene setup and 3D rendering
│   └── ui.js         # Interface management and event handling
├── index.html       # Main application entry point
└── styles.css       # Global design system and glassmorphic styles
```

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/aqua-explorer.git
   ```

2. **Open the project**:
   Since the project uses ES Modules for Three.js, it must be served via a local server to avoid CORS issues.
   
   - If you have Python installed:
     ```bash
     python -m http.server
     ```
   - If you use VS Code, you can use the **Live Server** extension.

3. **Navigate to `http://localhost:8000`** (or the port provided by your server).

## 🎨 Design Philosophy

Aqua Explorer follows a **"Futuristic Marine"** aesthetic. The design combines high-tech UI elements (inspired by radar and scanning interfaces) with the organic, fluid nature of the ocean. 

- **Colors**: Deep ocean blues (#001220), neon cyans (#00e5ff), and translucent whites.
- **Typography**: A mix of `Orbitron` for tech headers and `Inter` for readable body text.
- **Interactions**: Subtle micro-interactions on buttons and panels to provide tactile feedback.

## 📜 License

This project is open source. Feel free to use and adapt it for your own explorations.

---

*Made with ❤️ for the Ocean.*
