# My UI Library

A beautiful, interactive archive for showcasing UI components with copyable source code.

## Features

- Card-based component display
- Search and filter functionality
- Copy source code with one click
- Responsive design
- Easy to maintain and extend
- Language tags for each component

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Adding Components

The library uses a tab-based structure where each major category (Buttons, Cards, Progress Bar, etc.) is a tab, and each tab contains multiple component variations.

To add a new component, edit `src/data/components.json`. The structure is organized by category:

```json
{
  "Your Category Name": [
    {
      "id": 14,
      "name": "Your Component Name",
      "description": "A brief description of your component",
      "preview": "preview-type",
      "sourceCode": "const YourComponent = () => {\n  return <div>Your code here</div>;\n};"
    }
  ]
}
```

### Adding a New Category

To add a completely new category tab (like "Modal", "Dropdown", etc.), simply add a new key to the JSON:

```json
{
  "Buttons": [...],
  "Cards": [...],
  "Your New Category": [
    {
      "id": 15,
      "name": "Component Name",
      "description": "Description",
      "preview": "preview-type",
      "sourceCode": "..."
    }
  ]
}
```

### Preview Types

Currently supported preview types:
- `button-primary`, `button-secondary`, `button-icon` - Button variations
- `card`, `card-image` - Card components
- `progress-linear`, `progress-circular` - Progress indicators
- `switch`, `switch-label` - Toggle switches
- `search`, `search-filter` - Search bars
- `nav-horizontal`, `nav-vertical` - Navigation bars

You can add more preview types by editing `ComponentCard.jsx` and adding new cases to the `renderPreview()` function.

## Project Structure

```
src/
  ├── components/
  │   ├── ComponentCard.jsx      # Card component for displaying UI components
  │   ├── ComponentCard.css
  │   ├── CodeModal.jsx          # Modal for showing source code
  │   └── CodeModal.css
  ├── data/
  │   └── components.json        # All component data (easy to edit!)
  ├── App.jsx                    # Main app component
  ├── App.css
  ├── main.jsx                   # Entry point
  └── index.css
```

## Customization

- **Colors**: Edit the gradient colors in `App.css` and component CSS files
- **Layout**: Modify grid settings in `App.css` (`.components-grid`)
- **Styling**: All styles are in separate CSS files for easy customization

## License

MIT

