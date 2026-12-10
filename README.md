# IoT-Based Predictive Maintenance and Fault Detection System for Industrial Motors

**Smart Motor Monitor — Cloud-Based Motor Health Monitoring, Fault Detection and Remote Control**

An IoT-enabled motor monitoring system integrating ESP32, multi-sensor data acquisition, Firebase Realtime Database and a responsive web application for real-time monitoring, predictive condition assessment and remote motor control.

---

## 1. Project Overview

The IoT-Based Predictive Maintenance and Fault Detection System is designed to continuously monitor the operating condition of industrial motors and irrigation pumps.

The system measures electrical, mechanical and environmental parameters using three sensors connected to an ESP32 microcontroller. The collected data is processed locally and transmitted through Wi-Fi to Firebase Realtime Database.

The Smart Motor Monitor web application displays live motor readings, calculates a motor health index, identifies abnormal operating conditions, provides maintenance recommendations and allows remote control of the motor, cooling fan and buzzer.

The application is accessible through phones and laptops from different networks and supports English, Telugu and Hindi.

### Key Features

- Multi-sensor motor condition monitoring.
- Real-time voltage, current and power measurement.
- Vibration and acceleration monitoring.
- Temperature and humidity monitoring.
- Motor Health Index and predictive condition.
- Automatic fault detection using safety thresholds.
- Maintenance recommendations for detected faults.
- Firebase Realtime Database integration.
- Live web dashboard.
- Remote motor, fan and buzzer control.
- Historical data visualization and trend monitoring.
- English, Telugu and Hindi language support.

---

# 2. Complete System Architecture

The proposed system is divided into four major functional layers:

1. Data Acquisition Layer
2. Embedded Processing and Local Control Layer
3. Cloud Communication and Database Layer
4. Web Application and Remote Monitoring Layer

## 2.1 Overall System Architecture

```mermaid
flowchart TB

    subgraph S1["01  |  DATA ACQUISITION"]
        direction LR
        MOTOR["DC Motor<br/>Machine Under Monitoring"]
        INA["INA219<br/>Voltage • Current • Power"]
        MPU["MPU6050<br/>Acceleration • Vibration"]
        DHT["DHT11<br/>Temperature • Humidity"]

        MOTOR --> INA
        MOTOR --> MPU
        MOTOR --> DHT
    end

    subgraph S2["02  |  EMBEDDED PROCESSING"]
        direction LR
        ESP["ESP32<br/>Main Controller"]
        PROCESS["Sensor Data Processing<br/>Threshold Evaluation"]
        LCD["16×2 LCD<br/>Local Readings"]

        ESP --> PROCESS
        PROCESS --> LCD
    end

    subgraph S3["03  |  CLOUD COMMUNICATION"]
        direction LR
        WIFI["Wi-Fi<br/>Network Connectivity"]
        FIREBASE[("Firebase<br/>Realtime Database")]
        WIFI --> FIREBASE
    end

    subgraph S4["04  |  WEB APPLICATION"]
        direction LR
        APP["Smart Motor Monitor<br/>Web Application"]
        DASH["Live Dashboard<br/>Health • Readings • Alarms"]
        HISTORY["History & Trends<br/>Telemetry Charts"]
        SETTINGS["Settings<br/>Language • Thresholds"]

        APP --> DASH
        APP --> HISTORY
        APP --> SETTINGS
    end

    subgraph S5["05  |  LOCAL AND REMOTE CONTROL"]
        direction LR
        RELAY["Relay Module<br/>Motor ON / OFF"]
        FAN["DC Cooling Fan"]
        BUZZER["Alarm Buzzer"]
    end

    INA --> ESP
    MPU --> ESP
    DHT --> ESP

    PROCESS -->|"Sensor Readings"| WIFI
    FIREBASE -->|"Live Data"| APP

    APP -->|"Remote Commands"| FIREBASE
    FIREBASE -->|"Control Commands"| ESP

    ESP --> RELAY
    ESP --> FAN
    ESP --> BUZZER

    classDef sensor fill:#EAF2FF,stroke:#3973B9,color:#17365D,stroke-width:1.5px
    classDef controller fill:#DDF5F0,stroke:#168A78,color:#12483F,stroke-width:2px
    classDef cloud fill:#F0EAFE,stroke:#8064C8,color:#392A69,stroke-width:1.5px
    classDef app fill:#E5F3FF,stroke:#2878B8,color:#153B5B,stroke-width:1.5px
    classDef output fill:#FFF2DF,stroke:#D18A28,color:#704515,stroke-width:1.5px

    class MOTOR,INA,MPU,DHT sensor
    class ESP,PROCESS,LCD controller
    class WIFI,FIREBASE cloud
    class APP,DASH,HISTORY,SETTINGS app
    class RELAY,FAN,BUZZER output

    style S1 fill:#F5F8FF,stroke:#7A9ACB,stroke-width:1px
    style S2 fill:#EFFAF7,stroke:#4B9E8C,stroke-width:1px
    style S3 fill:#F7F3FF,stroke:#9A83D0,stroke-width:1px
    style S4 fill:#F0F7FF,stroke:#6B9FC9,stroke-width:1px
    style S5 fill:#FFFAF0,stroke:#D6A252,stroke-width:1px
```

## 2.2 Architecture Explanation

| Layer | Components | Function |
|---|---|---|
| Data Acquisition | INA219, MPU6050, DHT11 | Measures electrical, vibration and environmental parameters |
| Embedded Processing | ESP32, LCD | Processes sensor data and controls local hardware |
| Cloud Communication | Wi-Fi, Firebase | Transfers readings and remote control commands |
| Web Application | Smart Motor Monitor | Displays live readings, health status and historical data |
| Control | Relay, fan, buzzer | Controls motor operation and responds to abnormal conditions |

**Data flow:** DC Motor → Sensors → ESP32 → Wi-Fi → Firebase → Smart Motor Monitor.

**Control flow:** Smart Motor Monitor → Firebase → ESP32 → Relay / Fan / Buzzer.

---

# 3. Sensor Data Acquisition and Processing

The ESP32 continuously receives information from three sensors.

## 3.1 Sensor Architecture

```mermaid
flowchart LR

    subgraph INPUT["SENSOR INPUTS"]
        direction TB
        A["INA219<br/>Electrical Monitoring"]
        B["MPU6050<br/>Mechanical Monitoring"]
        C["DHT11<br/>Environmental Monitoring"]
    end

    subgraph MCU["ESP32 PROCESSING"]
        direction TB
        D["Sensor Initialization"]
        E["Read Sensor Values"]
        F["Calculate Total Acceleration"]
        G["Evaluate Safety Thresholds"]
    end

    subgraph OUTPUT["LOCAL OUTPUTS"]
        direction TB
        H["16×2 LCD<br/>Display Readings"]
        I["Relay<br/>Motor Control"]
        J["Cooling Fan"]
        K["Buzzer"]
    end

    A --> E
    B --> E
    C --> E

    D --> E
    E --> F
    F --> G

    G --> H
    G --> I
    G --> J
    G --> K

    classDef input fill:#EAF2FF,stroke:#3973B9,color:#17365D,stroke-width:1.5px
    classDef process fill:#E1F5EF,stroke:#168A78,color:#12483F,stroke-width:1.5px
    classDef output fill:#FFF2DF,stroke:#D18A28,color:#704515,stroke-width:1.5px

    class A,B,C input
    class D,E,F,G process
    class H,I,J,K output

    style INPUT fill:#F5F8FF,stroke:#7A9ACB
    style MCU fill:#EFFAF7,stroke:#4B9E8C
    style OUTPUT fill:#FFFAF0,stroke:#D6A252
```

## 3.2 Sensors and Their Functions

| Sensor | Measured Parameters | Purpose |
|---|---|---|
| INA219 | Voltage, current, power | Electrical condition monitoring |
| MPU6050 | X, Y, Z acceleration | Vibration and mechanical condition monitoring |
| DHT11 | Temperature, humidity | Environmental and thermal monitoring |

## 3.3 ESP32 Pin Connections

| Component | ESP32 Pin |
|---|---|
| I²C SDA | GPIO 21 |
| I²C SCL | GPIO 22 |
| DHT11 Data | GPIO 33 |
| Relay Control | GPIO 32 |

The INA219 and MPU6050 communicate through the I²C interface. The DHT11 uses a digital data connection.

---

# 4. Motor Fault Detection Workflow

The system compares sensor measurements against predefined safety thresholds.

## 4.1 Fault Detection Flowchart

```mermaid
flowchart TD

    A(["SYSTEM START"]) --> B["Initialize ESP32 and Sensors"]
    B --> C["Read Motor Sensor Data"]
    C --> D["Calculate Motor Parameters"]

    D --> E{"Current > 100 mA?"}

    E -->|"Yes"| F["Stall / Overload Fault"]
    E -->|"No"| G{"Temperature > 40°C?"}

    G -->|"Yes"| H["Overheating Fault"]
    G -->|"No"| I{"Vibration ≥ 11 m/s²?"}

    I -->|"Yes"| J["High Vibration Fault"]
    I -->|"No"| K{"Voltage < 9 V?"}

    K -->|"Yes"| L["Voltage Sag Fault"]
    K -->|"No"| M["Normal Operating Condition"]

    F --> N["Activate Fault Response"]
    H --> N
    J --> N
    L --> N

    N --> O["Update Motor Status"]
    M --> O

    O --> P["Display Readings on LCD"]
    P --> Q["Upload Data to Firebase"]
    Q --> R["Repeat Monitoring"]

    R --> C

    classDef start fill:#DDF5E8,stroke:#238653,color:#14532D,stroke-width:2px
    classDef process fill:#EAF2FF,stroke:#3973B9,color:#17365D,stroke-width:1.5px
    classDef decision fill:#FFF3D9,stroke:#C58B24,color:#704515,stroke-width:1.5px
    classDef fault fill:#FFE7E7,stroke:#C74A4A,color:#7A2020,stroke-width:1.5px
    classDef normal fill:#E5F5EA,stroke:#398A58,color:#18512F,stroke-width:1.5px

    class A start
    class B,C,D,N,O,P,Q,R process
    class E,G,I,K decision
    class F,H,J,L fault
    class M normal
```

## 4.2 Safety Thresholds

| Parameter | Fault Condition | Possible Cause |
|---|---|---|
| Current | Above 100 mA | Rotor stall or overload |
| Temperature | Above 40°C | Motor overheating |
| Vibration | 11 m/s² or more | Loose mounting or imbalance |
| Voltage | Below 9 V | Voltage sag or weak supply |

The MPU6050 measures acceleration in three axes. The total acceleration is calculated from the X, Y and Z components.

\[
A_{\text{total}}=\sqrt{A_x^2+A_y^2+A_z^2}
\]

The report uses approximately 9.8 m/s² as the resting acceleration due to gravity when interpreting the vibration threshold.

---

# 5. Cloud Communication and Firebase Integration

The ESP32 connects to Wi-Fi and communicates with Firebase Realtime Database.

## 5.1 Cloud Data Flow

```mermaid
flowchart LR

    subgraph DEVICE["DEVICE SIDE"]
        A["Sensors"]
        B["ESP32"]
        A --> B
    end

    subgraph CLOUD["CLOUD INFRASTRUCTURE"]
        C["Wi-Fi"]
        D[("Firebase<br/>Realtime Database")]
        C --> D
    end

    subgraph APPLICATION["APPLICATION SIDE"]
        E["Smart Motor Monitor"]
        F["Live Dashboard"]
        G["History Charts"]
        H["Remote Controls"]
        E --> F
        E --> G
        E --> H
    end

    B -->|"Upload Sensor Readings"| C
    D -->|"Live Sensor Data"| E

    H -->|"Control Commands"| D
    D -->|"Commands"| B

    classDef device fill:#EAF2FF,stroke:#3973B9,color:#17365D,stroke-width:1.5px
    classDef cloud fill:#F0EAFE,stroke:#8064C8,color:#392A69,stroke-width:1.5px
    classDef app fill:#E5F3FF,stroke:#2878B8,color:#153B5B,stroke-width:1.5px

    class A,B device
    class C,D cloud
    class E,F,G,H app

    style DEVICE fill:#F5F8FF,stroke:#7A9ACB
    style CLOUD fill:#F7F3FF,stroke:#9A83D0
    style APPLICATION fill:#F0F7FF,stroke:#6B9FC9
```

## 5.2 Communication Process

1. ESP32 initializes the sensors and connects to Wi-Fi.
2. Sensor readings are collected and processed.
3. The ESP32 uploads readings and motor status to Firebase.
4. The web application receives updated information.
5. The dashboard refreshes the displayed sensor values.
6. Remote control commands are written to Firebase.
7. ESP32 receives the commands and operates the relay, fan or buzzer.

---

# 6. Smart Motor Monitor Web Application

The final application is a hosted web application designed for remote motor monitoring and control.

**Application URL:** https://smartmotor-anish.netlify.app

## 6.1 Application Architecture

```mermaid
flowchart TB

    A["Firebase Realtime Database"]

    subgraph APP["SMART MOTOR MONITOR"]
        direction TB

        B["Dashboard"]
        C["Controls"]
        D["History"]
        E["Settings"]

        B --> F["Motor Health Index"]
        B --> G["Live Sensor Cards"]
        B --> H["Fault Status and Maintenance Tips"]

        C --> I["Motor Control"]
        C --> J["Fan Control"]
        C --> K["Buzzer Control"]

        D --> L["Historical Charts"]
        D --> M["Safety Limit Lines"]

        E --> N["Language Selection"]
        E --> O["ESP32 Connection Status"]
        E --> P["Alert Thresholds"]
    end

    A <-->|"Real-Time Data and Commands"| APP

    classDef database fill:#F0EAFE,stroke:#8064C8,color:#392A69,stroke-width:1.5px
    classDef main fill:#E5F3FF,stroke:#2878B8,color:#153B5B,stroke-width:1.5px
    classDef detail fill:#EAF7F3,stroke:#168A78,color:#12483F,stroke-width:1.2px

    class A database
    class B,C,D,E main
    class F,G,H,I,J,K,L,M,N,O,P detail

    style APP fill:#F4F8FF,stroke:#6B9FC9,stroke-width:1.5px
```

## 6.2 Application Modules

| Module | Function |
|---|---|
| Dashboard | Displays motor health, sensor readings and fault status |
| Controls | Controls motor, cooling fan and buzzer |
| History | Displays historical sensor data and safety-limit charts |
| Settings | Language selection, ESP32 status and alert thresholds |

## 6.3 Motor Health Index

The dashboard displays a motor health index and predictive condition.

The demonstrated states include:

- OPTIMAL: Motor parameters are within the defined safety limits.
- DEGRADED: Abnormal conditions have been identified and the health score has decreased.

The health index is displayed as a percentage and is used to communicate the overall motor condition.

## 6.4 Fault Alarms and Maintenance Recommendations

| Fault | Trigger | System Response |
|---|---|---|
| Stall / Overload | Current above 100 mA | Displays overload warning and maintenance tip |
| Overheating | Temperature above 40°C | Displays overheating alarm |
| High Vibration | Vibration ≥ 11 m/s² | Displays vibration warning |
| Voltage Sag | Voltage below 9 V | Displays voltage warning |
| Health Trend | Health index falling | Displays health-trend warning |

---

# 7. Development Stages

The project was completed in three stages.

| Stage | Development | Outcome |
|---|---|---|
| Mini Project 1 | Hardware and sensor implementation | ESP32-based motor monitoring prototype |
| Mini Project 2 | Wi-Fi, cloud database and local dashboard | Network-based monitoring and remote control |
| Mini Project 3 | Firebase integration and hosted web application | Smart Motor Monitor accessible from any network |

### Mini Project 1 — Hardware Implementation

- ESP32 interfaced with INA219, MPU6050 and DHT11.
- DC motor integrated with the monitoring setup.
- 16×2 LCD for local readings.
- Relay, cooling fan and buzzer control.
- Sensor validation through Serial Monitor.

### Mini Project 2 — Wi-Fi Monitoring

- ESP32 connected to Wi-Fi.
- Cloud database integration.
- Web dashboard for live monitoring.
- Motor health index and telemetry log.
- Remote motor, fan and buzzer controls.
- Dashboard accessible on devices connected to the same Wi-Fi network.

### Mini Project 3 — Smart Motor Monitor

- Firebase Realtime Database integration.
- Hosted web application.
- Motor health ring and predictive condition.
- Fault alarms and maintenance tips.
- Health-trend warning.
- Historical charts with safety-limit lines.
- English, Telugu and Hindi language support.
- Remote motor, fan and buzzer control.

---

# 8. Hardware Requirements

| Component | Quantity | Purpose |
|---|---:|---|
| ESP32 Development Board | 1 | Main controller |
| DC Motor | 1 | Motor under monitoring |
| INA219 | 1 | Voltage, current and power measurement |
| MPU6050 | 1 | Acceleration and vibration measurement |
| DHT11 | 1 | Temperature and humidity measurement |
| 16×2 LCD | 1 | Local display |
| Relay Module | 1 | Motor ON/OFF control |
| DC Cooling Fan | 1 | Cooling response |
| Buzzer | 1 | Audible fault indication |
| Jumper Wires | As required | Circuit connections |
| Power Supply | 1 | Supplies the system |

---

# 9. Software Requirements and Technologies

| Technology | Application |
|---|---|
| Arduino IDE | ESP32 firmware development |
| C/C++ | Embedded programming |
| ESP32 | Microcontroller and Wi-Fi |
| Firebase Realtime Database | Cloud data storage and command exchange |
| HTML | Web application structure |
| CSS | Application styling |
| JavaScript | Dashboard functionality |
| Netlify | Web application hosting |
| I²C | Sensor communication |

---

# 10. Installation and Setup

## 10.1 Hardware Setup

1. Connect INA219 and MPU6050 to ESP32 using I²C.
2. Connect DHT11 to GPIO 33.
3. Connect the relay control to GPIO 32.
4. Connect the LCD, cooling fan and buzzer.
5. Connect the DC motor through the relay circuit.
6. Verify power and sensor connections.

## 10.2 ESP32 Setup

1. Install Arduino IDE.
2. Select the ESP32 development board.
3. Install the required sensor libraries.
4. Configure Wi-Fi credentials.
5. Configure Firebase connection details.
6. Upload the ESP32 firmware.
7. Verify sensor readings through Serial Monitor.

## 10.3 Firebase Setup

1. Create or open a Firebase project.
2. Enable Firebase Realtime Database.
3. Configure the ESP32 database connection.
4. Configure the web application to access the database.
5. Verify that sensor readings and control commands synchronize correctly.

## 10.4 Web Application Setup

The web application is hosted on Netlify.

The deployed application can be accessed here:

https://smartmotor-anish.netlify.app

To reproduce the application locally, use the actual project source files and configure the Firebase connection settings. Add exact dependency installation commands once the source-code files are included in this repository.

---

# 11. Testing and Results

The system was tested under normal and degraded operating conditions.

## 11.1 Normal Operating Condition

| Parameter | Observed Value |
|---|---:|
| Motor Health Index | 98% |
| Predictive Condition | OPTIMAL |
| Current | 41 mA |
| Vibration | 9.71 m/s² |
| Temperature | 28.7°C |
| Voltage | 12 V |
| Power | 491 mW |
| Humidity | 51% |

## 11.2 Degraded Operating Condition

| Parameter | Observed Value |
|---|---:|
| Motor Health Index | 55% |
| Predictive Condition | DEGRADED |
| Current | 130 mA |
| Vibration | 9.85 m/s² |
| Temperature | 28.7°C |
| Voltage | 12 V |
| Power | 1570 mW |
| Humidity | 52% |

## 11.3 Experimental Observations

- The system successfully detected the stall/overload condition when current increased above the defined limit.
- Current increased from 41 mA to 130 mA.
- Power increased from 491 mW to 1570 mW.
- Motor health index decreased from 98% to 55%.
- Predictive condition changed from OPTIMAL to DEGRADED.
- The application displayed the corresponding maintenance recommendation.
- The hosted application displayed the same live data on phones and laptops.

These are observed prototype results from the project report, not universal motor safety ratings.

---

# 12. Screenshots and Demonstration

Add the actual project photographs and application screenshots to the repository.

## 12.1 Hardware Implementation

```markdown
![Hardware Setup](Screenshots/hardware_setup.jpg)
```

## 12.2 Dashboard — Optimal Condition

```markdown
![Optimal Dashboard](Screenshots/optimal_dashboard.png)
```

## 12.3 Dashboard — Degraded Condition

```markdown
![Degraded Dashboard](Screenshots/degraded_dashboard.png)
```

## 12.4 Application Settings

```markdown
![Application Settings](Screenshots/settings.png)
```

## 12.5 Project Demonstration Video

Add your project demonstration video link here after uploading it to a publicly accessible platform.

---

# 13. Limitations

- The current system is a prototype tested with a DC motor.
- The threshold values are configured for the demonstrated prototype.
- Wi-Fi and Firebase connectivity are required for remote monitoring.
- The current predictive condition is based on the implemented health assessment logic, not a trained machine-learning remaining-life model.
- User authentication and access control require further development.
- Field validation with real irrigation pumps is still required.

---

# 14. Future Scope

The following enhancements are proposed for future development:

- Push notifications and SMS alerts when the application is closed.
- User login and authentication for secure remote control.
- Field testing with real agricultural irrigation pumps.
- Machine-learning-based remaining useful life estimation.
- Support for larger AC and three-phase industrial motors.
- Advanced cloud-based analytics and maintenance planning.

---

# 15. Applications

- Agricultural irrigation pump monitoring.
- Industrial motor condition monitoring.
- Manufacturing facilities.
- Water pumping stations.
- Remote equipment monitoring.
- Industrial predictive maintenance systems.

---

# 16. Team Members

| Register Number | Team Member |
|---|---|
| AP24110020073 | Anish |
| AP24110020114 | Abhiram |
| AP24110020088 | Trihas |
| AP24110020132 | Bharath Varma |

**Project Guide:** Rupesh Kumar Yadav  
**Department:** Electronics and Communication Engineering  
**Institution:** SRM University–AP  
**Academic Year:** 2025–2026

---

# 17. Conclusion

The IoT-Based Predictive Maintenance and Fault Detection System demonstrates the integration of embedded systems, multi-sensor monitoring, cloud connectivity and web-based remote control.

The ESP32 collects electrical, mechanical and environmental measurements through INA219, MPU6050 and DHT11 sensors. The readings are processed locally and transmitted to Firebase Realtime Database, where the Smart Motor Monitor application displays live motor health information.

The application provides a motor health index, predictive condition, fault alarms, maintenance recommendations, historical charts and remote control functionality. Its multilingual interface supports English, Telugu and Hindi.

The project demonstrates how IoT technology can improve motor monitoring, support early fault identification and enable remote operation, particularly for agricultural irrigation pumps.

---

# 18. License

Add an appropriate open-source license before permitting public reuse or redistribution of the source code.

**Project Domain:** IoT | Embedded Systems | Predictive Maintenance | ESP32 | Firebase | Web Development | Industrial Automation
