// Define Arduino blocks
Blockly.Blocks['arduino_digital_write'] = {
  init: function() {
    this.appendValueInput("VALUE")
        .setCheck("Boolean")
        .appendField("digitalWrite pin")
        .appendField(new Blockly.FieldNumber(13, 0, 13), "PIN")
        .appendField("to")
        .appendField(new Blockly.FieldDropdown([["HIGH", "HIGH"], ["LOW", "LOW"]]), "STATE");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(180);
    this.setTooltip('Write a value to a digital pin');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_digital_write'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const state = block.getFieldValue('STATE');
  return `digitalWrite(${pin}, ${state});\n`;
};

Blockly.Blocks['arduino_digital_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("digitalRead pin")
        .appendField(new Blockly.FieldNumber(13, 0, 13), "PIN");
    this.setOutput(true, "Boolean");
    this.setColour(180);
    this.setTooltip('Read a value from a digital pin');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_digital_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`digitalRead(${pin})`, 0];
};

Blockly.Blocks['arduino_analog_write'] = {
  init: function() {
    this.appendValueInput("VALUE")
        .setCheck("Number")
        .appendField("analogWrite pin")
        .appendField(new Blockly.FieldNumber(3, 3, 11, 1), "PIN")
        .appendField("value")
        .appendField(new Blockly.FieldNumber(128, 0, 255), "VALUE");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(180);
    this.setTooltip('Write an analog value (PWM) to a pin');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_analog_write'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const value = block.getFieldValue('VALUE');
  return `analogWrite(${pin}, ${value});\n`;
};

Blockly.Blocks['arduino_analog_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("analogRead pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN");
    this.setOutput(true, "Number");
    this.setColour(180);
    this.setTooltip('Read an analog value from a pin');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_analog_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

Blockly.Blocks['arduino_delay'] = {
  init: function() {
    this.appendValueInput("DELAY_TIME")
        .setCheck("Number")
        .appendField("delay")
        .appendField(new Blockly.FieldNumber(1000, 0, 100000), "DELAY_TIME")
        .appendField("ms");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(180);
    this.setTooltip('Wait for specified time');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_delay'] = function(block) {
  const delay = block.getFieldValue('DELAY_TIME');
  return `delay(${delay});\n`;
};

Blockly.Blocks['arduino_serial_print'] = {
  init: function() {
    this.appendValueInput("CONTENT")
        .setCheck(null)
        .appendField("Serial.print");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(180);
    this.setTooltip('Print data to the Serial Monitor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_serial_print'] = function(block) {
  const content = javascriptGenerator.valueToCode(block, 'CONTENT', javascriptGenerator.ORDER_ATOMIC);
  return `Serial.print(${content});\n`;
};

Blockly.Blocks['arduino_serial_println'] = {
  init: function() {
    this.appendValueInput("CONTENT")
        .setCheck(null)
        .appendField("Serial.println");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(180);
    this.setTooltip('Print data with newline to the Serial Monitor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['arduino_serial_println'] = function(block) {
  const content = javascriptGenerator.valueToCode(block, 'CONTENT', javascriptGenerator.ORDER_ATOMIC);
  return `Serial.println(${content});\n`;
};

// Sensor blocks
Blockly.Blocks['sensor_ultrasonic'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("HC-SR04 distance (cm)")
        .appendField("trigger pin")
        .appendField(new Blockly.FieldNumber(9, 2, 13), "TRIG_PIN")
        .appendField("echo pin")
        .appendField(new Blockly.FieldNumber(10, 2, 13), "ECHO_PIN");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Ultrasonic sensor distance measurement');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_ultrasonic'] = function(block) {
  const trigPin = block.getFieldValue('TRIG_PIN');
  const echoPin = block.getFieldValue('ECHO_PIN');
  return [`getUltrasonicDistance(${trigPin}, ${echoPin})`, 0];
};

Blockly.Blocks['sensor_dht11_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("DHT11 sensor pin")
        .appendField(new Blockly.FieldNumber(2, 2, 13), "PIN");
    this.appendDummyInput()
        .appendField("read")
        .appendField(new Blockly.FieldDropdown([["temperature", "TEMP"], ["humidity", "HUM"]]), "TYPE");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('DHT11 temperature/humidity sensor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_dht11_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const type = block.getFieldValue('TYPE');
  if (type === 'TEMP') {
    return [`dht11.getTemperature(${pin})`, 0];
  } else {
    return [`dht11.getHumidity(${pin})`, 0];
  }
};

Blockly.Blocks['sensor_light_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("LDR light sensor pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Light dependent resistor sensor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_light_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

Blockly.Blocks['sensor_sound_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Sound sensor pin A")
        .appendField(new Blockly.FieldNumber(1, 0, 5), "PIN");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Sound sensor reading');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_sound_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

Blockly.Blocks['sensor_pir_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("PIR motion sensor pin")
        .appendField(new Blockly.FieldNumber(2, 2, 13), "PIN");
    this.setOutput(true, "Boolean");
    this.setColour(300);
    this.setTooltip('PIR motion sensor reading');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_pir_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`digitalRead(${pin})`, 0];
};

// LM35 Temperature Sensor
Blockly.Blocks['sensor_lm35_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("LM35 Temperature Sensor (pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read temperature from LM35 sensor in Celsius');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_lm35_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`(analogRead(A${pin}) * 0.00488 * 100.0)`, 0];
};

// Joystick Sensor
Blockly.Blocks['sensor_joystick_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Joystick (X pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "X_PIN")
        .appendField(", Y pin A")
        .appendField(new Blockly.FieldNumber(1, 0, 5), "Y_PIN")
        .appendField(")");
    this.appendDummyInput()
        .appendField("read")
        .appendField(new Blockly.FieldDropdown([["X-axis", "X"], ["Y-axis", "Y"]]), "AXIS");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read joystick position');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_joystick_read'] = function(block) {
  const axis = block.getFieldValue('AXIS');
  const xPin = block.getFieldValue('X_PIN');
  const yPin = block.getFieldValue('Y_PIN');
  if (axis === 'X') {
    return [`analogRead(A${xPin})`, 0];
  } else {
    return [`analogRead(A${yPin})`, 0];
  }
};

// Potentiometer
Blockly.Blocks['sensor_potentiometer_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Potentiometer (pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read potentiometer value');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_potentiometer_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

// Button
Blockly.Blocks['sensor_button_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Button (pin")
        .appendField(new Blockly.FieldNumber(2, 2, 13), "PIN")
        .appendField(")");
    this.setOutput(true, "Boolean");
    this.setColour(300);
    this.setTooltip('Read button state');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_button_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`digitalRead(${pin})`, 0];
};

// Gas Sensor (MQ-2)
Blockly.Blocks['sensor_gas_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Gas Sensor (MQ-2) (pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read gas level from MQ-2 sensor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_gas_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

// Soil Moisture Sensor
Blockly.Blocks['sensor_soil_moisture_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Soil Moisture Sensor (pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read soil moisture level');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_soil_moisture_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`analogRead(A${pin})`, 0];
};

// Rotary Encoder
Blockly.Blocks['sensor_rotary_encoder'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("Rotary Encoder (pin A")
        .appendField(new Blockly.FieldNumber(2, 2, 13), "PIN_A")
        .appendField(", pin B")
        .appendField(new Blockly.FieldNumber(3, 2, 13), "PIN_B")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read rotary encoder position');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_rotary_encoder'] = function(block) {
  const pinA = block.getFieldValue('PIN_A');
  const pinB = block.getFieldValue('PIN_B');
  return [`getRotaryEncoderPos(${pinA}, ${pinB})`, 0];
};

// Accelerometer (MPU6050)
Blockly.Blocks['sensor_mpu6050_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("MPU6050 Accelerometer/Gyroscope");
    this.appendDummyInput()
        .appendField("read")
        .appendField(new Blockly.FieldDropdown([
          ["Accel X", "ACCEL_X"], 
          ["Accel Y", "ACCEL_Y"], 
          ["Accel Z", "ACCEL_Z"],
          ["Gyro X", "GYRO_X"], 
          ["Gyro Y", "GYRO_Y"], 
          ["Gyro Z", "GYRO_Z"]
        ]), "TYPE");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read accelerometer and gyroscope values from MPU6050');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_mpu6050_read'] = function(block) {
  const type = block.getFieldValue('TYPE');
  switch(type) {
    case 'ACCEL_X': return [`mpu6050.accelX`, 0];
    case 'ACCEL_Y': return [`mpu6050.accelY`, 0];
    case 'ACCEL_Z': return [`mpu6050.accelZ`, 0];
    case 'GYRO_X': return [`mpu6050.gyroX`, 0];
    case 'GYRO_Y': return [`mpu6050.gyroY`, 0];
    case 'GYRO_Z': return [`mpu6050.gyroZ`, 0];
    default: return [`0`, 0];
  }
};

// RFID Reader
Blockly.Blocks['sensor_rfid_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("RFID Reader (pin")
        .appendField(new Blockly.FieldNumber(10, 2, 13), "PIN")
        .appendField(")");
    this.setOutput(true, "String");
    this.setColour(300);
    this.setTooltip('Read RFID tag ID');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_rfid_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`readRFID(${pin})`, 0];
};

// Barometric Pressure Sensor (BMP180)
Blockly.Blocks['sensor_bmp180_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("BMP180 Barometric Pressure Sensor");
    this.appendDummyInput()
        .appendField("read")
        .appendField(new Blockly.FieldDropdown([
          ["Temperature (°C)", "TEMP"], 
          ["Pressure (Pa)", "PRESSURE"], 
          ["Altitude (m)", "ALTITUDE"]
        ]), "TYPE");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read temperature, pressure or altitude from BMP180 sensor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_bmp180_read'] = function(block) {
  const type = block.getFieldValue('TYPE');
  switch(type) {
    case 'TEMP': return [`bmp180.temperature`, 0];
    case 'PRESSURE': return [`bmp180.pressure`, 0];
    case 'ALTITUDE': return [`bmp180.altitude`, 0];
    default: return [`0`, 0];
  }
};

// Infrared Distance Sensor
Blockly.Blocks['sensor_ir_distance_read'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("IR Distance Sensor (pin A")
        .appendField(new Blockly.FieldNumber(0, 0, 5), "PIN")
        .appendField(")");
    this.setOutput(true, "Number");
    this.setColour(300);
    this.setTooltip('Read distance from IR distance sensor');
    this.setHelpUrl('');
  }
};

javascriptGenerator['sensor_ir_distance_read'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return [`getIRDistanse(A${pin})`, 0];
};

// Actuator blocks
Blockly.Blocks['actuator_led_on'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("turn LED on pin")
        .appendField(new Blockly.FieldNumber(13, 2, 13), "PIN")
        .appendField("ON");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn LED on');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_led_on'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `digitalWrite(${pin}, HIGH);\n`;
};

Blockly.Blocks['actuator_led_off'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("turn LED on pin")
        .appendField(new Blockly.FieldNumber(13, 2, 13), "PIN")
        .appendField("OFF");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn LED off');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_led_off'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `digitalWrite(${pin}, LOW);\n`;
};

Blockly.Blocks['actuator_led_blink'] = {
  init: function() {
    this.appendValueInput("BLINK_COUNT")
        .setCheck("Number")
        .appendField("blink LED on pin")
        .appendField(new Blockly.FieldNumber(13, 2, 13), "PIN")
        .appendField("times")
        .appendField(new Blockly.FieldNumber(3, 1, 10), "BLINK_COUNT")
        .appendField("delay")
        .appendField(new Blockly.FieldNumber(500, 100, 2000), "DELAY_TIME")
        .appendField("ms");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Blink LED a number of times');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_led_blink'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const count = block.getFieldValue('BLINK_COUNT');
  const delay = block.getFieldValue('DELAY_TIME');
  return `blinkLED(${pin}, ${count}, ${delay});\n`;
};

Blockly.Blocks['actuator_servo_write'] = {
  init: function() {
    this.appendValueInput("ANGLE")
        .setCheck("Number")
        .appendField("servo on pin")
        .appendField(new Blockly.FieldNumber(9, 2, 13), "PIN")
        .appendField("angle")
        .appendField(new Blockly.FieldNumber(90, 0, 180), "ANGLE");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Set servo motor angle');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_servo_write'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const angle = block.getFieldValue('ANGLE');
  return `servo${pin}.write(${angle});\n`;
};

Blockly.Blocks['actuator_motor_on'] = {
  init: function() {
    this.appendValueInput("SPEED")
        .setCheck("Number")
        .appendField("turn motor on pin")
        .appendField(new Blockly.FieldNumber(3, 2, 13), "PIN")
        .appendField("ON at speed")
        .appendField(new Blockly.FieldNumber(200, 0, 255), "SPEED");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn DC motor on at specified speed');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_motor_on'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const speed = block.getFieldValue('SPEED');
  return `analogWrite(${pin}, ${speed});\n`;
};

Blockly.Blocks['actuator_motor_off'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("turn motor on pin")
        .appendField(new Blockly.FieldNumber(3, 2, 13), "PIN")
        .appendField("OFF");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn DC motor off');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_motor_off'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `digitalWrite(${pin}, LOW);\n`;
};

Blockly.Blocks['actuator_buzzer_on'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("turn buzzer on pin")
        .appendField(new Blockly.FieldNumber(8, 2, 13), "PIN")
        .appendField("ON");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn buzzer on');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_buzzer_on'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `digitalWrite(${pin}, HIGH);\n`;
};

Blockly.Blocks['actuator_buzzer_off'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("turn buzzer on pin")
        .appendField(new Blockly.FieldNumber(8, 2, 13), "PIN")
        .appendField("OFF");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Turn buzzer off');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_buzzer_off'] = function(block) {
  const pin = block.getFieldValue('PIN');
  return `digitalWrite(${pin}, LOW);\n`;
};

Blockly.Blocks['actuator_buzzer_tone'] = {
  init: function() {
    this.appendValueInput("FREQUENCY")
        .setCheck("Number")
        .appendField("buzzer on pin")
        .appendField(new Blockly.FieldNumber(8, 2, 13), "PIN")
        .appendField("play tone at")
        .appendField(new Blockly.FieldNumber(1000, 100, 5000), "FREQUENCY")
        .appendField("Hz");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(240);
    this.setTooltip('Play tone at specified frequency');
    this.setHelpUrl('');
  }
};

javascriptGenerator['actuator_buzzer_tone'] = function(block) {
  const pin = block.getFieldValue('PIN');
  const frequency = block.getFieldValue('FREQUENCY');
  return `tone(${pin}, ${frequency});\n`;
};

// Initialize Blockly workspace
let workspace;

document.addEventListener('DOMContentLoaded', function() {
  // Create the Blockly workspace
  const toolbox = document.getElementById('toolbox');
  workspace = Blockly.inject('blocklyDiv', {
    toolbox: toolbox,
    grid: {
      spacing: 20,
      length: 3,
      colour: '#ccc',
      snap: true
    },
    trashcan: true,
    zoom: {
      controls: true,
      wheel: true,
      startScale: 1.0,
      maxScale: 3,
      minScale: 0.3,
      scaleSpeed: 1.2
    }
  });

  // Set up button event handlers
  document.getElementById('runButton').addEventListener('click', generateCode);
  document.getElementById('downloadButton').addEventListener('click', downloadCode);
  document.getElementById('clearButton').addEventListener('click', clearWorkspace);

  // Generate code when blocks change
  workspace.addChangeListener(generateCode);
});

// Generate and display Arduino code
function generateCode() {
  if (workspace) {
    const arduinoCode = javascriptGenerator.workspaceToCode(workspace);
    document.getElementById('codeOutput').textContent = formatArduinoCode(arduinoCode);
  }
}

// Format the generated code as a proper Arduino sketch
function formatArduinoCode(code) {
  return `#include <Arduino.h>
#include <DHT.h>
#include <Wire.h>
#include <MPU6050.h>
#include <SPI.h>

// Function declarations
void setup();
void loop();
int getUltrasonicDistance(int trigPin, int echoPin);
void blinkLED(int pin, int count, int delayTime);
int getRotaryEncoderPos(int pinA, int pinB);
String readRFID(int pin);
int getIRDistanse(int pin);

void setup() {
  // Initialize pins and peripherals
  Serial.begin(9600);
  
  // Setup code from blocks
  ${code.split('\n').filter(line => line.trim() !== '').join('\n  ')}
}

void loop() {
  // Your main code here
  delay(100); // Small delay to prevent blocking
}

// Helper functions
int getUltrasonicDistance(int trigPin, int echoPin) {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  int distance = duration * 0.034 / 2;
  return distance;
}

void blinkLED(int pin, int count, int delayTime) {
  for (int i = 0; i < count; i++) {
    digitalWrite(pin, HIGH);
    delay(delayTime);
    digitalWrite(pin, LOW);
    delay(delayTime);
  }
}

int getRotaryEncoderPos(int pinA, int pinB) {
  static int lastEncoded = 0;
  static long encoderValue = 0;
  int lastMSB = 0;
  int lastLSB = 0;

  int msb = digitalRead(pinA);
  int lsb = digitalRead(pinB);

  int encoded = (msb << 1) | lsb;
  int sum  = (lastEncoded << 2) | encoded;

  if (sum == 0b1101 || sum == 0b0100 || sum == 0b0010 || sum == 0b1011) encoderValue++;
  if (sum == 0b1110 || sum == 0b0111 || sum == 0b0001 || sum == 0b1000) encoderValue--;

  lastEncoded = encoded;
  return encoderValue;
}

String readRFID(int pin) {
  // Simulated RFID reading - in real implementation, this would interface with RFID module
  return "RFID_TAG_ID";
}

int getIRDistanse(int pin) {
  // Convert analog reading to distance (approximation)
  int value = analogRead(pin);
  // Simple formula to convert analog reading to distance in cm
  // This is a simplified approximation
  if (value > 10) {
    return (6762.8 * pow(value, -0.922));
  } else {
    return 0;
  }
}`;
}

// Download the Arduino code as a .ino file
function downloadCode() {
  if (workspace) {
    const arduinoCode = javascriptGenerator.workspaceToCode(workspace);
    const formattedCode = formatArduinoCode(arduinoCode);
    
    const blob = new Blob([formattedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arduino_code.ino';
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 0);
  }
}

// Clear the workspace
function clearWorkspace() {
  if (workspace) {
    workspace.clear();
  }
}