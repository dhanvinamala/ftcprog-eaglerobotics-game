import { Chapter } from '../../types';

export const chapter5: Chapter = {
  id: 4,
  name: 'Sensors & Feedback',
  island: 'Aurora Spire',
  emoji: '🏆',
  color: '#9B5DE5',
  subtitle: 'Color · Distance · Touch · IMU',
  steps: [
    { type: 'story', id: 'c5_s1', speaker: 'ZEPHYR', text: 'Aurora Spire... The highest point in the Archipelago. This is where my optical and sensory processors used to live.' },
    { type: 'story', id: 'c5_s2', speaker: 'ZEPHYR', text: 'A robot without sensors is just a blind machine running an imaginary script. It expects the world to be perfect. But the FTC field is messy. Game elements move. The robot gets bumped.' },
    
    // Thorough Info 1
    {
      type: 'info',
      id: 'c5_i1',
      title: 'The Sensor Arsenal',
      content: 'FTC allows many different classes of physical sensors. You must initialize them in your `hardwareMap` just like a motor.\n\n**1. `ColorSensor`**: Reads a surface and returns numerical values (0-255) for Red, Green, Blue, and Alpha channels. Used for finding team props.\n**2. `DistanceSensor`**: Uses lasers (Time of Flight) to literally measure the distance to the wall. Extremely reliable.\n**3. `TouchSensor`**: A tiny physical button. Returns `true` when pressed. Crucial for limit switches on crane arms.\n**4. `IMU`**: An Inertial Measurement Unit built directly into the Control Hub. It has a gyroscope and reads your robot\'s exact compass heading (-180° to 180°).',
      code: '// Fetching them from the map\nDistanceSensor distance = hardwareMap.get(DistanceSensor.class, "distance_sensor");\nTouchSensor limitSwitch = hardwareMap.get(TouchSensor.class, "arm_limit");\n\n// Polling them for data\ndouble cm = distance.getDistance(DistanceUnit.CM);\nboolean isHit = limitSwitch.isPressed();'
    },
    {
      type: 'drill',
      id: 'c5_d1',
      question: 'Which sensor is practically mandatory to use as a "Hardware Limit Switch" to prevent a powerful arm motor from violently tearing itself apart against the chassis limit?',
      options: [
        'ColorSensor', 
        'DistanceSensor', 
        'TouchSensor (Push Button)', 
        'IMU'
      ],
      answer: 2,
      explanation: 'While distance sensors are cool, a simple TouchSensor is absolute physical proof that an arm has bottomed out. You write logic: if the touch sensor is pressed, cut motor power to 0 instantly.'
    },

    // Thorough Info 2
    {
      type: 'info',
      id: 'c5_i2',
      title: 'Sensor-Driven Autonomous Logic',
      content: 'The most advanced autonomous routes don\'t use `sleep()` or even `encoders` alone. They use **Sensor-Driven Logic**.\n\nInstead of saying: "Drive forward 24 inches and hope the wall is there."\nYou say: "Drive forward UNTIL the distance sensor reads less than 10 centimeters."\n\nTo achieve this, you use a `while` loop, checking the sensor every single millisecond. The moment the condition is met, the loop breaks, and you immediately stop the motors.',
      code: '// This loop runs thousands of times, checking the laser constantly\n// Notice we protect it with opModeIsActive() !!\nwhile (opModeIsActive() && dist.getDistance(DistanceUnit.CM) > 10.0) {\n    \n    // Keep moving at moderate speed\n    leftMotor.setPower(0.4);\n    rightMotor.setPower(0.4);\n    \n    // Provide live feedback for debugging\n    telemetry.addData("Laser Readout", dist.getDistance(DistanceUnit.CM));\n    telemetry.update();\n}\n\n// We broke out of the loop! That means the wall is close!\nleftMotor.setPower(0);\nrightMotor.setPower(0);'
    },
    {
      type: 'mission',
      id: 'c5_m1',
      title: 'Writing the Distance Guard',
      missionType: 'fill',
      prompt: 'Construct the logic to read a DistanceSensor and forcefully halt the robot if it comes dangerously close (under 15 cm) to a wall.',
      referenceCode: '// Make sure to pass DistanceUnit.CM to get the correctly converted double value.\nif (dist.getDistance(DistanceUnit.CM) < 15) { motor.setPower(0); }',
      template: 'DistanceSensor dist = hardwareMap.get(________, "distance");\n\n// We poll the real-time distance in centimeters\ndouble cmToWall = dist.________(DistanceUnit.CM);\n\n// Protect the chassis!\nif (cmToWall < ________) {\n    motor.setPower(0);\n}',
      answers: ['DistanceSensor.class', 'getDistance', '15'],
      hints: [
        'Grab it from the map. It\'s a DistanceSensor.',
        'Which method executes the laser check? It returns a double.',
        'The prompt indicated a threshold of 15.'
      ]
    },

    { type: 'story', id: 'c5_s3', speaker: 'ZEPHYR', text: 'All 5 foundational cores restored! Code execution flawless. Aurora Spire blazes with purple light.' },
    { type: 'story', id: 'c5_s4', speaker: 'ZEPHYR', text: 'The island network is permanently anchored now. You have saved my mind. But if you wish to conquer the competition... darker challenges lie ahead.' }
  ]
};
