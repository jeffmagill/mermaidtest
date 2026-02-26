# 🎨 Mermaid Visualization Hub

A central repository for building, storing, and hosting [Mermaid](https://mermaid.js.org/) diagrams for documentation purposes.

## 📋 Features

- **Multiple Diagram Types**: Pre-configured examples for flowcharts, sequence diagrams, class diagrams, state diagrams, ER diagrams, and Gantt charts
- **Build System**: Automated script to generate SVG and PNG outputs from Mermaid source files
- **Web Viewer**: Beautiful HTML interface to view all diagrams with live rendering
- **Easy Integration**: Export diagrams for use in documentation, wikis, presentations, and more

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)

### Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd mermaidtest
```

2. Install dependencies:
```bash
npm install
```

### Usage

#### View Diagrams in Browser

Start the local web server:
```bash
npm start
```

Then open http://localhost:3000 in your browser to see all diagrams rendered beautifully.

#### Build Static Outputs

Generate SVG and PNG files from your Mermaid diagrams:
```bash
npm run build
```

This will:
- Read all `.mmd` files from the `diagrams/` directory
- Generate SVG files in `output/svg/`
- Generate PNG files in `output/png/`

**Note**: The build script requires a Chromium browser installation. If you're running in a headless environment (like CI/CD), you can:
- Use the web viewer (`npm start`) which renders diagrams directly in the browser using the Mermaid CDN
- Use the [Mermaid Live Editor](https://mermaid.live/) to export individual diagrams
- Install the required browser dependencies for your environment

## 📁 Directory Structure

```
mermaidtest/
├── diagrams/              # Source Mermaid diagram files (.mmd)
│   ├── flowchart-example.mmd
│   ├── sequence-example.mmd
│   ├── class-example.mmd
│   ├── state-example.mmd
│   ├── er-example.mmd
│   └── gantt-example.mmd
├── output/               # Generated diagram outputs (gitignored)
│   ├── svg/             # SVG format outputs
│   └── png/             # PNG format outputs
├── scripts/             # Build and serve scripts
│   ├── build.js        # Builds diagrams to SVG/PNG
│   └── serve.js        # Local development server
├── index.html          # Web viewer for diagrams
├── package.json        # Node.js dependencies and scripts
└── README.md          # This file
```

## 📊 Example Diagrams

The repository includes 6 example diagrams demonstrating different Mermaid capabilities:

### 1. Flowchart
Perfect for process flows, decision trees, and workflows.

### 2. Sequence Diagram
Ideal for API interactions, system communications, and event flows.

### 3. Class Diagram
Great for object-oriented design and system architecture.

### 4. State Diagram
Useful for state machines, lifecycle diagrams, and process states.

### 5. Entity Relationship Diagram
Essential for database design and data modeling.

### 6. Gantt Chart
Excellent for project timelines, schedules, and planning.

## ✏️ Creating New Diagrams

1. Create a new `.mmd` file in the `diagrams/` directory:
```bash
touch diagrams/my-new-diagram.mmd
```

2. Add your Mermaid syntax to the file:
```mermaid
flowchart LR
    A[Start] --> B[Process]
    B --> C[End]
```

3. Build the diagram:
```bash
npm run build
```

4. View it in the browser by refreshing http://localhost:3000

## 🔧 Customization

### Changing the Server Port

Edit `scripts/serve.js` and modify the `PORT` constant:
```javascript
const PORT = 8080; // Change to your preferred port
```

### Adding More Diagrams to the Viewer

Edit `index.html` and add a new card section following the existing pattern:
```html
<div class="card">
    <h2>My Diagram</h2>
    <div class="diagram-container">
        <div class="mermaid">
            <!-- Your Mermaid syntax here -->
        </div>
    </div>
</div>
```

### Theming

The web viewer uses Mermaid's default theme. To change it, modify the mermaid initialization in `index.html`:
```javascript
mermaid.initialize({ 
    startOnLoad: true, 
    theme: 'dark' // Options: 'default', 'dark', 'forest', 'neutral'
});
```

## 📖 Mermaid Syntax Resources

- [Official Mermaid Documentation](https://mermaid.js.org/)
- [Flowchart Syntax](https://mermaid.js.org/syntax/flowchart.html)
- [Sequence Diagram Syntax](https://mermaid.js.org/syntax/sequenceDiagram.html)
- [Class Diagram Syntax](https://mermaid.js.org/syntax/classDiagram.html)
- [State Diagram Syntax](https://mermaid.js.org/syntax/stateDiagram.html)
- [ER Diagram Syntax](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)
- [Gantt Chart Syntax](https://mermaid.js.org/syntax/gantt.html)

## 🤝 Contributing

1. Add your diagram to the `diagrams/` directory
2. Run `npm run build` to generate outputs
3. Test your diagram in the web viewer
4. Commit and push your changes

## 📄 License

MIT License - Feel free to use this for your documentation needs!