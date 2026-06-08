import { Chapter } from '../../types';

export const chapter10: Chapter = {
  id: 9,
  name: 'Competition Readiness',
  island: 'Summit Crown',
  emoji: '👑',
  color: '#FF4ECD',
  subtitle: 'Dashboards · Checklists · Polish',
  steps: [
    { 
      type: 'story', 
      id: 'c10_s1', 
      speaker: 'ZEPHYR', 
      text: 'Summit Crown. The final peak. Your logic engines are powerful, but the competition is chaotic, stressful, and punishing.',
      choices: [
        { label: 'Are we not perfectly prepared?', response: 'You have perfect code for a perfect world. But the real field isn\'t perfect. Cables get ripped out. Batteries die.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c10_s2', 
      speaker: 'ZEPHYR', 
      text: 'If a sensor disconnects in a match, the default Java behavior is to throw an Exception and violently crash the robot loop. We don\'t default. We safeguard.' 
    },
    
    // Info 1
    {
      type: 'info',
      id: 'c10_i1',
      title: 'FTC Dashboard Tuning',
      content: 'FTC Dashboard is an incredible diagnostic tool that runs a live web server internally on your robot\'s Control Hub. You can connect your laptop via Wi-Fi and see real-time graphing, variable tweaking, and webcam streams directly in your browser.\n\nBy simply tagging any constants class with `@Config`, any static variable can be typed in live via the browser and modified INSTANTLY on the robot. \n\nNo compiling. No pushing code. You can literally tune your PID velocity variables mid-drive while the robot is spinning around on the field!',
      code: '// Annotate a config class to allow live variable editing in the browser\n@Config\npublic class DriveConstants {\n    public static double MAX_VEL = 50.0;\n    public static double PID_P = 2.0;\n}\n\n// Send rich graphable logs to the dashboard\nTelemetryPacket packet = new TelemetryPacket();\npacket.put("Real-time Velocity", currentVel);\npacket.put("Target Velocity", targetVel);\ndashboard.sendTelemetryPacket(packet);'
    },
    {
      type: 'drill',
      id: 'c10_d1',
      question: 'What is a massive operational advantage of utilizing the FTC Dashboard (`@Config`) during team practice?',
      options: [
        'It charges the Hub battery remotely.', 
        'It automatically writes the autonomous splines for you.', 
        'You can tune abstract constants and physics variables live in-browser without repeatedly recompiling the codebase.', 
        'It increases raw driving RPM limits by bypassing safeties.'
      ],
      answer: 2,
      explanation: 'With FTC dashboard, you can open Chrome, change a PID `kP` constant from 1.0 to 1.5, and the robot immediately uses the new value to drive, slashing tuning sessions from hours down to minutes.'
    },

    // Info 2
    {
      type: 'info',
      id: 'c10_i2',
      title: 'Initialization Check Lists & Assertions',
      content: 'During the `INIT` phase—that incredibly tense 2 minutes before the referees whistle the match to START—you must run system diagnostics.\n\nRead all sensors. Assert their presence. Ensure visual targets aren\'t completely blind. Ensure distance lasers aren\'t reading `null`.\n\nIf a sensor is unplugged or returns null, use `requestOpModeStop()` to violently prevent the program from running. Do NOT just wait for a Java crash! If the robot detects a physical fatal fault, immediately tell the driver via `telemetry` in bright text.',
      code: 'public void runOpMode() {\n    colorSensor = hardwareMap.get(ColorSensor.class, "color");\n    \n    // Self Check!\n    if (colorSensor == null) {\n        // FATAL SYSTEM FAULT!\n        telemetry.addData("SYS STATUS", "ERROR: Color sensor NULL. CHECK WIRES.");\n        telemetry.update();\n        \n        // Halt immediately. Prevent the robot from moving.\n        requestOpModeStop();\n        return;\n    }\n}'
    },
    {
      type: 'drill',
      id: 'c10_d2',
      question: 'What is the strategic purpose of writing custom hardware checks that forcefully run `requestOpModeStop()` in the `INIT` phase?',
      options: [
        'To force a Java timeout that buys the driver time.', 
        'Let the robot crash anyways so Android logs the specific stacktrace.', 
        'Warn the driver with telemetry and halt early, explicitly telling the pit crew that a wire is disconnected BEFORE the match actually begins.', 
        'It deletes the corrupted device from XML configs.'
      ],
      answer: 2,
      explanation: 'Stopping the OpMode proactively in the INIT phase gives the drive team essential time to look at the screen, panic, and plug the cable back into the Hub before the START whistle blows.'
    },

    {
      type: 'mission',
      id: 'c10_m1',
      title: 'Safe OpMode Initialization',
      missionType: 'fill',
      prompt: 'Construct an assertive initialization check. See if a sensor is null, alert the dashboard, and kill the OpMode safely.',
      referenceCode: 'if (s == null) { telemetry.update(); requestOpModeStop(); }',
      template: 'public void runOpMode() {\n    DistanceSensor dist = hardwareMap.get(DistanceSensor.class, "dist");\n    \n    if (dist == ________) {\n        telemetry.addData("SYS ALERT", "I2C Sensor disconnected!");\n        telemetry.________();\n        \n        // Halt the OpMode instantly\n        ________(); \n        return;\n    }\n}',
      answers: ['null', 'update', 'requestOpModeStop'],
      hints: [
        'Check if the object is utterly empty (null).',
        'Push the alert to the physical phone screen.',
        'The method that tells the system to quit.'
      ]
    },
    
    { 
      type: 'story', 
      id: 'c10_s3', 
      speaker: 'ZEPHYR', 
      text: 'Resilient. Clear. Precise. You have reached the summit. The Archipelago is completely stabilized.' 
    },
    { 
      type: 'story', 
      id: 'c10_s4', 
      speaker: 'ZEPHYR', 
      text: 'You are now ready for the real FTC field. Build what lasts. Build what matters. Good luck in the metal world.' 
    }
  ]
};
