import { Chapter } from '../../types';

export const chapter4: Chapter = {
  id: 3,
  name: 'Autonomous Basics',
  island: 'Sundown Reach',
  emoji: '🤖',
  color: '#FFD700',
  subtitle: 'Encoder Driving · Sleep vs Encoders',
  steps: [
    { type: 'story', id: 'c4_s1', speaker: 'ZEPHYR', text: 'Sundown Reach. A place where time is an illusion. Here, there are no drivers.' },
    { type: 'story', id: 'c4_s2', speaker: 'ZEPHYR', text: 'Autonomous mode. 30 seconds. No human intervention. Everything must be mathematically pre-programmed.' },

    {
      type: 'info',
      id: 'c4_i1',
      title: 'The Mistake of Sleep()',
      content: 'In your rookie year, you might tell a robot to drive forward using `sleep()`.\n\n`motor.setPower(0.5);`\n`sleep(2000);`\n`motor.setPower(0);`\n\nThe logic seems simple: "Drive at half power for exactly 2 seconds."\n\n**Why this ruins your match:**\nIf your battery is at 14 volts, the robot travels 3 feet. If your battery drops to 12 volts later in the day, the robot travels 2 feet in those same 2 seconds. The floor friction might change. The motors get hot. `sleep()` relies on TIME, but your objective is DISTANCE. \n\nWe don\'t use time. We use Encoders.',
      code: '// A recipe for disaster on the field:\npublic void driveForwardBadly() {\n    leftMotor.setPower(1.0);\n    rightMotor.setPower(1.0);\n    \n    // Never rely on this for spatial movement!!!\n    sleep(1500); \n    \n    leftMotor.setPower(0);\n    rightMotor.setPower(0);\n}'
    },
    {
      type: 'drill',
      id: 'c4_d1',
      question: 'Why does an encoder-driven robot produce drastically more consistent autonomous paths than a sleep()-driven robot?',
      options: [
        'Encoders spin the motors faster by bypassing Java overhead.', 
        'Encoders measure the literal rotation of the motor shaft (distance), rendering battery voltage fluctuations irrelevant.', 
        'sleep() commands actually crash FTC robots if they exceed 1000ms.', 
        'Encoders are physically built into the camera system.'
      ],
      answer: 1,
      explanation: 'Encoders track physical ticks on the back of the motor shaft. The robot simply applies power until it achieves exactly the number of ticks you requested, whether it takes 1.0 second or 1.5 seconds.'
    },

    {
      type: 'info',
      id: 'c4_i2',
      title: 'The RUN_TO_POSITION Pattern',
      content: 'The FTC SDK has an incredibly powerful built-in governor for encoders called `RUN_TO_POSITION`. It uses internal PID calculations to accelerate and decelerate perfectly to a target tick count.\n\nTo use it, you execute an exact 5-step sequence:\n\n1. `STOP_AND_RESET_ENCODER` – Clears old values back to 0.\n2. `setTargetPosition(ticks)` – Tells the governor the destination.\n3. `RUN_TO_POSITION` – Turns on the smart auto-pilot mode.\n4. `setPower(maxSpeed)` – This acts as a speed limit. The robot won\'t exceed this speed, but it will slow down dynamically near the end.\n5. `while(motor.isBusy())` – A while-loop that freezes your code so it doesn\'t move to the next step until the motor actually arrives!',
      code: '// An unbreakable method pattern:\nleftMotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);\nleftMotor.setTargetPosition(1500); // 1500 rotational ticks\n\nleftMotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);\n\n// Set maximum allowed speed\nleftMotor.setPower(0.5); \n\n// The code loops here continuously until the motor finishes its journey\nwhile (leftMotor.isBusy() && opModeIsActive()) {\n    telemetry.addData("Moving", "We are in transit...");\n    telemetry.update();\n}\n\n// Safely remove power when done\nleftMotor.setPower(0);'
    },
    {
      type: 'mission',
      id: 'c4_m1',
      title: 'Coding the Auto-Pilot',
      missionType: 'fill',
      prompt: 'Complete the pattern to drive utilizing Encoders. Remember the exact sequence: Reset -> Target -> RunMode -> Power -> Wait.',
      referenceCode: '// Review the 5 essential steps in order:\nmotor.setMode(DcMotor.RunMode.STOP_AND_RESET_ENCODER);\nmotor.setTargetPosition(target);\nmotor.setMode(DcMotor.RunMode.RUN_TO_POSITION);\nmotor.setPower(max_vel);\nwhile(motor.isBusy()) {}',
      template: 'motor.setMode(DcMotor.RunMode.________);\nmotor.setTargetPosition(2000);\nmotor.setMode(DcMotor.RunMode.________);\nmotor.________(0.7);\n\n// Hold the program here until it reaches 2000 ticks\nwhile (motor.________() && opModeIsActive()) {\n    telemetry.update();\n}',
      answers: ['STOP_AND_RESET_ENCODER', 'RUN_TO_POSITION', 'setPower', 'isBusy'],
      hints: [
        'You must wipe the old ticks clean.',
        'Turn on the smart governor mode.',
        'Give it a maximum speed limit.',
        'Loop as long as the motor is "busy" driving.'
      ]
    },

    { type: 'story', id: 'c4_s3', speaker: 'ZEPHYR', text: 'Sundown Reach erupts gold! The systems calculate distance autonomously. No drifting. No guessing.' },
    { type: 'story', id: 'c4_s4', speaker: 'ZEPHYR', text: 'We have one final foundational island left. Prepare for Aurora Spire.' }
  ]
};
