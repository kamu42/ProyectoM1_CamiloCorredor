## 📖 Live version

here  yoiu can see a live  version of the  pallete generator 

https://kamu42.github.io/ProyectoM1_CamiloCorredor/

# 🎨 Color Palette Generator

A responsive color palette generator built using HTML, CSS, and vanilla JavaScript.

This project allows users to generate random color palettes, switch between different color formats, and lock specific colors while generating new combinations.

## 📖 Project Overview

The Color Palette Generator started as a simple JavaScript exercise focused on generating random numbers to create RGBA color values.

As the project evolved, additional features were implemented to improve the user experience and explore different frontend development concepts.

The development process followed these stages:

### 1. Random Color Generation

The first version focused on generating random numerical values representing the components of an RGBA color.

- Red: 0–255
- Green: 0–255
- Blue: 0–255
- Alpha: 0–1

JavaScript's Math.random() function was used to generate these values dynamically.

### 2. Building the Color Grid

After implementing the random color generator, a visual structure was created to display multiple colors simultaneously.

CSS Grid was used to organize the palette into individual color cards.

Each card displays:
- A randomly generated background color.
- The corresponding color value.
- Interactive functionality.

### 3. Supporting Multiple Color Formats

The project was extended by introducing a selector that allows users to switch between different color formats.

Supported formats:

- HEX (#FF5733)
- RGBA (rgba(255, 87, 51, 1))
- HSL (hsl(11, 100%, 60%))

JavaScript functions handle the conversion and formatting of the generated colors.

### 4. Dynamic Palette Generation

Users can generate new color combinations dynamically.

The interface updates without requiring a page reload.

### 5. Color Locking

A lock feature was introduced to allow users to preserve specific colors.

When a color is locked:
- Its value is stored.
- The color remains unchanged when generating new palettes.
- Other unlocked colors continue changing.

This provides greater control when creating color combinations.

## ✨ Features

- Random color generation
- Support for HEX, RGBA, and HSL formats
- Dynamic color palette rendering
- Adjustable palette size
- Responsive layout using CSS Grid
- Copy color values to clipboard
- Lock and unlock individual colors
- Interactive user interface

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- CSS Grid
- DOM Manipulation
- Clipboard API

## 📁 Project Structure

The following is an example of how the project can be organized:

Color-Palette-Generator/
│
├── Html/
│   └── Palette.html
│
├── Css/
│   └── Palette.css
│
├── Js/
│   └── Palette.js
│
├── assets/
│   └── lock.png
│
├── tests/
│   └── palette.test.js
│
├── package.json
│
└── README.md

### Folder Descriptions

- Html/: Contains the main HTML structure.
- Css/: Contains styles and responsive layouts.
- Js/: Contains color generation, conversion, and interaction logic.
- assets/: Stores images and interface icons.
- tests/: Contains automated tests.
- package.json: Defines dependencies and testing commands.

## 🚀 Getting Started

### Prerequisites

To run the application, you need:

- A modern web browser.
- A code editor such as Visual Studio Code.
- Node.js and npm if you want to run automated tests.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project directory:

```bash
cd YOUR_REPOSITORY
```

### 2. Run the Application

Open the project using Visual Studio Code.

You can use the Live Server extension to run the application locally.

1. Open Palette.html.
2. Right-click the file.
3. Select "Open with Live Server".
4. The application will open in your browser.

For a project without a build process, you can also open the HTML file directly in a browser, although using a local development server is recommended.

## 🧪 Testing

The project can be configured to use Vitest or Jest for automated JavaScript testing.

These tools can test functionality such as:

- Random color generation.
- Valid RGB component ranges.
- Color format conversions.
- Palette size handling.

### Option A: Using Vitest jest tester Extention

Install Vitest Jest extention:

in the  bottom  right  part  of the  IDE you can  see a  new   Go lkive  option   where  you can launcha  local  run for the palette generator

## 🎯 Learning Objectives

This project was developed to practice and strengthen fundamental frontend development concepts.

Main learning objectives include:

- JavaScript functions and arrays.
- Random number generation.
- DOM manipulation.
- Dynamic HTML element creation.
- Event listeners and event propagation.
- CSS Grid and responsive design.
- State management using JavaScript.
- Working with multiple color formats.
- Organizing frontend project files.
- Writing automated JavaScript tests.

## 🔮 Future Improvements

Potential improvements include:

- Exporting color palettes.
- Saving favorite palettes.
- Improving accessibility.
- Adding color harmony generation.
- Implementing additional unit tests.

## 👨‍💻 Author

Camilo Corredor

Developed as a frontend learning project using HTML, CSS, and JavaScript.