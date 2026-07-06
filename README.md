# FoodNinja 🥷🍳

> **Smart Fridge-to-Recipe Recommendation System Using Computer Vision**

FoodNinja is a mobile-first responsive web application designed to reduce household food waste and simplify meal planning. Using browser-based computer vision (via **TensorFlow.js** and the **COCO-SSD** model) or interactive mock scans, FoodNinja detects ingredients in your refrigerator and immediately recommends ranked recipes matching what you have on hand.

---

## 🚀 Key Features

* **Real-time Computer Vision**: Uses your device's webcam to scan, localize, and tag food items (apples, bananas, broccoli, carrots, bread, etc.) directly in the browser—no server uploads required!
* **Mock Scan Mode (Demo)**: Testing on a desktop or away from a fridge? Select one of three preset fridge shelf mockups (Vegetables, Breakfast, or Salad prep) to run a simulated visual laser scan and populate ingredients.
* **Smart Matching & Ranking**: Evaluates pantry items against a local database of 10+ gourmet recipes. Ranks results by:
  * **Highest Match %** (using Jaccard similarity/overlap logic)
  * **Fewest Missing Ingredients**
  * **Fastest Prep Time**
* **Virtual Pantry Dashboard**: Easily adjust ingredient quantities, track freshness / waste risks (via visual progress indicators), or manually search and add custom staples.
* **Stats & Dynamic Shopping List**: View pantry category diversity in a custom SVG donut chart, track your environmental offset (simulated CO₂ saved), and check off missing items to automatically add them to your pantry upon purchase.

---

## 🛠️ Tech Stack

* **Frontend Layout**: Vanilla HTML5, modern semantic structure, and mobile-first phone chassis shell simulator.
* **Styling System**: Custom Vanilla CSS featuring glassmorphism, responsive flexboxes/grids, fluid layouts, keyframe laser sweep animations, and vivid neon-glow presets.
* **Core Logic**: Modern ES6+ JavaScript.
* **Computer Vision**: TensorFlow.js (`@tensorflow/tfjs`) & COCO-SSD object detection model (`@tensorflow-models/coco-ssd`).
* **Dev Server**: Vite (for rapid hot-reloading and serving locally under secure contexts).

---

## 💻 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v14 or higher)

### Run the App Locally

1. Open your terminal in the project directory:
   ```bash
   cd D:\vsc\foodninja
   ```

2. Start the Vite development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

---

## 🤖 How the Computer Vision Works

1. **Secure Context**: Modern browsers restrict camera access (`getUserMedia`) to secure origins (`localhost` or `https://`). Vite serves the site locally to satisfy this requirement.
2. **Object Detection**: When you activate the scanner, a `requestAnimationFrame` loop copies frames from the webcam feed to an offscreen Canvas.
3. **Model Inference**: TensorFlow.js performs inference locally in the browser, identifying objects and drawing custom bounding boxes with confidence levels directly onto the viewport canvas overlay.
4. **Synonyms and Mappings**: The detected class labels are mapped to culinary ingredients (e.g. `sandwich` -> `bread`, `bottle` -> `milk`) before being added to your virtual pantry.
