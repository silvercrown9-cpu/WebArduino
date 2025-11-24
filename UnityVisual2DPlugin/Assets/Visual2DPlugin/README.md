# Visual 2D Game Designer Plugin

A Unity3D plugin that provides a visual designer interface for creating 2D games.

## Features

- Visual grid-based level design
- Object placement tools
- Prefab management
- Grid snapping
- Level export/import functionality
- Custom editor window interface

## Installation

1. Copy the `Visual2DPlugin` folder to your Unity project's `Assets` folder
2. The plugin will be automatically available in the Unity Editor

## Usage

### Opening the Designer Window

Go to `Window > Visual 2D Designer` to open the main designer interface.

### Designer Tabs

The designer window has four main tabs:

1. **Designer**: Main tools for placing objects and designing levels
2. **Elements**: Manage available prefabs and objects
3. **Settings**: Configure grid and designer settings
4. **Export**: Export and import level data

### Basic Workflow

1. Add prefabs to the "Elements" tab
2. Select a prefab and use "Place Selected Object" to add it to the scene
3. Use the grid settings to control spacing and appearance
4. Export your level when finished

## Components

### Visual2DGameDesigner

Main component for controlling design mode settings. Add this to an empty GameObject in your scene to enable design mode features.

### Visual2DElement

Component that marks objects as visual elements in the designer. Automatically added to placed objects.

### Visual2DManager

Singleton manager that handles the overall design workflow and state management.

## Keyboard Shortcuts

- `G` - Place the currently selected object (when in object placement mode)

## Requirements

- Unity 2019.4 or later
- 2D Project setup (though works with 3D projects too)

## Limitations

This is a basic implementation of a 2D visual designer. Advanced features like animation, scripting, and complex level logic are not included but can be extended.

## Extending the Plugin

The plugin is designed to be extensible. You can add new tools, export formats, and features by extending the existing classes.