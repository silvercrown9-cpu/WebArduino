# Arduino Blockly Visual Programming

A web-based visual programming interface for Arduino using Blockly, allowing users to create Arduino programs using drag-and-drop blocks instead of writing code manually.

## Features

- **Visual Programming**: Create Arduino programs using drag-and-drop blocks
- **Beautiful Interface**: Modern, responsive design with gradient backgrounds and intuitive layout
- **Standard Arduino Blocks**: Includes all basic Arduino functions like digital/analog I/O, delays, serial communication
- **Sensor Support**: Blocks for common sensors (ultrasonic, temperature, light, sound, PIR)
- **Actuator Control**: Blocks for controlling LEDs, servos, motors, and buzzers
- **Code Generation**: Automatically generates Arduino-compatible C++ code
- **Code Download**: Download the generated code as a .ino file for Arduino IDE

## Blocks Included

### Core Arduino Blocks
- Digital I/O (digitalWrite, digitalRead, pinMode)
- Analog I/O (analogWrite, analogRead)
- Time functions (delay)
- Serial communication (Serial.print, Serial.println, Serial.begin)

### Sensor Blocks
- Ultrasonic sensor (HC-SR04) distance measurement
- DHT11 temperature/humidity sensor
- Light sensor (LDR)
- Sound sensor
- PIR motion sensor

### Actuator Blocks
- LED control (on/off/blink)
- Servo motor control
- DC motor control
- Buzzer control (on/off/tone)

## How to Use

1. Drag blocks from the toolbox to the workspace
2. Connect blocks to create your Arduino program
3. The generated Arduino code will appear in the code panel
4. Click "Run Code" to update the generated code
5. Click "Download Code" to save the Arduino sketch as a .ino file
6. Click "Clear Workspace" to start over

## Generated Code Structure

The application generates complete Arduino sketches with:
- Proper includes and function declarations
- Setup and loop functions
- Helper functions for complex operations
- Proper formatting for Arduino IDE

## Technical Details

- Built with Blockly (visual programming library)
- Frontend: HTML, CSS, JavaScript
- Server: Node.js with Express
- Responsive design for different screen sizes

## Running the Application

The application is served via a Node.js Express server on port 3000.

## Educational Value

This tool is perfect for:
- Beginners learning Arduino programming
- Students in STEM education
- Prototyping Arduino projects quickly
- Teaching programming concepts visually

## Architecture

- index.html: Main application structure
- style.css: Styling and responsive design
- main.js: Blockly block definitions and application logic
- server.js: Express server to serve the application