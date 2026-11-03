# IoT-Based Fault Detection System in DC Motor

## Project Overview

The IoT-Based Fault Detection System in DC Motor is designed to monitor the operating conditions of a DC motor and identify abnormal operating behaviour using sensor-based monitoring and IoT technology.

The system uses an ESP32 microcontroller interfaced with multiple sensors to measure electrical, thermal and vibration parameters. The collected data is processed to identify abnormal conditions and displayed through a monitoring dashboard.

The system also supports motor control and alert mechanisms to improve monitoring and operational safety.

## Objectives

- Monitor the operating conditions of a DC motor.
- Measure voltage, current, power, temperature and vibration.
- Identify abnormal motor operating conditions.
- Display real-time sensor information through a dashboard.
- Provide motor ON/OFF control.
- Implement cooling fan and buzzer control based on operating conditions.

## Hardware Components

| Component | Purpose |
|---|---|
| ESP32 Development Board | Main controller and Wi-Fi connectivity |
| DC Motor | Motor under monitoring |
| INA219 Sensor | Voltage, current and power measurement |
| MPU6050 Sensor | Acceleration and vibration monitoring |
| DHT11 Sensor | Temperature and humidity measurement |
| 16×2 LCD | Displays sensor readings and system status |
| Relay Module | Motor ON/OFF control |
| DC Fan | Cooling mechanism |
| Buzzer | Audible warning indication |

## Software and Technologies

- ESP32 Programming
- Arduino IDE
- Embedded C / C++
- Wi-Fi Communication
- Sensor Interfacing
- Web-Based Monitoring Dashboard

## Working Principle

1. The ESP32 initializes the connected sensors and hardware components.
2. The INA219 measures motor voltage, current and power.
3. The MPU6050 measures acceleration and vibration.
4. The DHT11 monitors temperature and humidity.
5. The ESP32 processes the collected sensor readings.
6. The readings are compared with predefined threshold values to identify abnormal operating conditions.
7. The system activates the buzzer and cooling fan when abnormal conditions are detected.
8. Sensor readings and motor status are displayed on the monitoring dashboard.
9. The dashboard provides controls for motor ON/OFF operation, cooling fan and buzzer.

## Fault Detection Parameters

The system monitors the following parameters:

- Voltage
- Current
- Power
- Temperature
- Humidity
- Acceleration and vibration

The implemented warning thresholds documented in the project include:

- Temperature above 40°C
- Current above 100 mA
- Acceleration of 11 m/s² or higher

## Dashboard Features

- Real-time motor monitoring
- Motor operating status
- Motor health indicator
- Voltage and current readings
- Power consumption monitoring
- Temperature and humidity monitoring
- Vibration monitoring
- Motor ON/OFF control
- Cooling fan control
- Buzzer testing
- Recent sensor telemetry log

## Applications

- Industrial motor monitoring
- Electrical equipment monitoring
- Motor condition monitoring
- Industrial automation
- Motor fault identification

## Project Status

**Core Project Completed**

The ESP32-based motor monitoring system, sensor interfacing, fault detection logic and dashboard-based monitoring and control have been implemented.

## Author

Pulicherla Abhiram

Electronics and Communication Engineering
