# Dino-Draft | Paleo-Nature Field Survey & Area Map

**Dino-Draft** is a technical paleontological field survey visualization platform and global fossil site explorer powered by Gemini and D3.js cartography.

---

## 🌟 Key Features

1. **Interactive Cartographic Map (`MapCanvas.tsx`)**:
   - Custom D3 Natural Earth projection map styled with natural park aesthetics (chartreuse meadows, ocean waves, hand-drawn clouds, expedition sailboats, and lollipop trees).
   - Interactive site markers with animated radar pulses, coordinate toolsets, and sequential expedition trail paths.

2. **Gemini-Powered AI Intelligence (`geminiService.ts`)**:
   - **Structured Taxa Data**: Fetches live paleontological metadata, geological contexts, and inventory records.
   - **Taxa Blueprint Illustrations**: Generates scientific field sketches and reconstructions on demand.

3. **Specimen Comparison Duel Mode (`DinoComparisonModal.tsx`)**:
   - Side-by-side morphological and combat statistics analysis comparing any two dinosaurs across metrics such as threat score, diet, osteological completeness, and length.

4. **Fossil Dig Site Simulator (`DigSiteSimulatorModal.tsx`)**:
   - An interactive stratigraphic excavation mini-game where users unearth buried fossils across sedimentary grid tiles to earn discovery points and collect rare prehistoric specimens.

5. **Geological Epoch Filtering**:
   - Filter dinosaur taxa instantly by geological periods such as *Late Cretaceous* and *Late Jurassic*.

6. **Expedition Field Journal & Inventory**:
   - Comprehensive overview tabs displaying specimen vital statistics, fossil recovery records, climate vectors, and period indexes.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Cartography & Geospatial**: D3.js, Topojson-Client
- **AI Integration**: `@google/genai` SDK with server-side proxy routes (`server.ts`)
- **Icons**: Lucide React

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`.

### Production Build

To build the application for production:
```bash
npm run build
```
