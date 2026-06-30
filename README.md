# Fractal Learning Platform

Welcome to the **Fractal Learning Platform**, an interactive educational experience designed to explore the beauty and mathematical principles behind fractals. Built with **Three.js** and **GLSL**, this platform provides real-time visualization and intuitive controls to learn and experiment with fractals interactively.

---

## Features

### 🔍 Interactive Exploration Mode
- Toggle exploration mode to enable dynamic interaction with the fractal rendering.

### 🔄 Real-Time Zoom Adjustment
- Use the zoom slider to explore fractals at varying levels of detail.

### 🎨 Minimalist and Engaging Design
- A frosted glass UI and subtle gradient backgrounds ensure a clean and modern visual experience.

---

## Getting Started

### Prerequisites
This project requires no installation or dependencies beyond a web browser. Simply open the `index.html` file in any modern web browser, and you're ready to explore fractals interactively.

### Steps to Run
1. **Download or Clone the Repository**
   ```bash
   git clone https://github.com/your-username/fractal-learning-platform.git
   ```

2. **Navigate to the Project Directory**
   ```bash
   cd fractal-learning-platform
   ```

3. **Open the Platform**
   - Open the `index.html` file in your preferred web browser.

---

## Controls

### Zoom Slider
- **Control**: `Zoom: <input type="range" id="zoom-slider">` (with an updated ARIA label for accessibility)
- **Effect**: Adjusts the zoom level of the fractal in real-time.
- **How to Use**: Drag the slider left to zoom out and right to zoom in. The current zoom level is displayed under the slider.

### Explore Button
- **Control**: `<button id="explore-button">Toggle Exploration Mode</button>`
- **Effect**: Toggles an interactive mode for exploring the fractal. The button now has enhanced hover and focus states for better visual feedback.
- **How to Use**: Click the button to enable or disable exploration mode. This may change the visual appearance or interactivity of the fractal.

---

## What This Demonstrates
This platform serves as an educational tool for:

1. **Understanding Fractals**:
   - Learn about self-similarity, recursion, and infinite detail through visual and interactive fractal rendering.

2. **Real-Time Graphics with Three.js**:
   - Experience the power of the Three.js library for 3D rendering and real-time interactivity in the browser.

3. **Fragment Shaders with GLSL**:
   - Explore the basics of GPU programming and how shaders can generate complex visual patterns like fractals.

---

## Technologies Used

- **Three.js**: A JavaScript library for 3D rendering and animations in the browser.
- **GLSL**: OpenGL Shading Language for custom fragment shaders powering the fractal visuals.
- **HTML/CSS**: Minimalistic frosted glass and gradient design with improved accessibility and responsiveness.

---

## Folder Structure

```
fractal-learning-platform/
├── index.html       # Main entry point of the platform
├── fractal.js       # Fractal generation and rendering logic
├── README.md        # Project overview, how to run, controls, and features
```

---

## Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request with enhancements, bug fixes, or new features.

---

## License
This project is licensed under the MIT License. See the LICENSE file for details.

---

Enjoy exploring the fascinating world of fractals!