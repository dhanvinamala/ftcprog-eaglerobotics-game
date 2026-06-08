import { Chapter } from '../../types';

export const chapter2: Chapter = {
  id: 1,
  name: 'TeleOp Driving',
  island: 'Gear Atoll',
  emoji: '🔧',
  color: '#00FF88',
  subtitle: 'Gamepad · Tank Drive · Servos',
  steps: [
    { 
      type: 'story', 
      id: 'c2_s1', 
      speaker: 'ZEPHYR', 
      text: 'Gear Atoll. Do you hear that awful grinding sound?',
      choices: [
        { label: 'Yes, it sounds like tearing metal.', response: 'Precisely. Motors receiving errant signals. A robot is only as safe as its motor limits.' },
        { label: 'Are the engines broken?', response: 'Not broken. Misguided. Without precision code, raw power is destructive.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c2_s2', 
      speaker: 'ZEPHYR', 
      text: 'We must build the bridge between human fingers and raw voltage. We must map the gamepads.' 
    },

    // Detailed Info 1
    {
      type: 'info',
      id: 'c2_i1',
      title: 'The Anatomy of a Gamepad',
      content: 'In FTC, your drivers use a standard controller (like a Logitech F310 or PS4 controller).\n\nThe SDK provides access to two controllers natively: `gamepad1` and `gamepad2`. Each has different types of inputs that return very different data types in Java.\n\n**1. Analog Sticks / Triggers (Return Double numbers)**\n• `left_stick_y`, `left_stick_x`, `right_stick_y`, `right_stick_x`: Return decimals from `-1.0` to `1.0`.\n• `left_trigger`, `right_trigger`: Return decimals from `0.0` (unpressed) to `1.0` (fully pressed).\n\n**2. Digital Buttons (Return Boolean true/false)**\n• `a`, `b`, `x`, `y`\n• `left_bumper`, `right_bumper`\n• `dpad_up`, `dpad_down`, `dpad_left`, `dpad_right`\n\n**CRITICAL QUIRK:** On the joysticks, pushing UP returns a NEGATIVE number. Pushing DOWN returns a POSITIVE number. You almost always want to negate the Y-axis so that pushing up yields a positive power to drive forward.',
      code: '// Example: Grab reading from the left joystick Y axis\n// Notice the minus sign! This flips it so UP = +1.0\ndouble forwardPower = -gamepad1.left_stick_y;\n\n// Example: Grab reading from the A button\nboolean isShooting = gamepad1.a;\n\ntelemetry.addData("Power desired", forwardPower);\ntelemetry.addData("Shooting?", isShooting);'
    },
    {
      type: 'drill',
      id: 'c2_d1',
      question: 'Why do sophisticated FTC coders almost always write `-gamepad1.left_stick_y` with a minus sign in front?',
      options: [
        'It tells the motor to spin backward.', 
        'It reduces the electrical power to preserve battery life.', 
        'Because the gamepad physically reports pushing UP as a negative number, so flipping it makes UP intuitively mean positive forward power.', 
        'It is a requirement created by Java math logic.'
      ],
      answer: 2,
      explanation: 'Hardware controllers often treat the top-left corner as the origin for some reason. The SDK maps PUSHING THE STICK UP to -1.0. By negating it (`-gamepad.left_stick_y`), you convert it to +1.0, which makes it infinitely easier to feed into a motor for forward driving.'
    },

    // Detailed Info 2
    {
      type: 'info',
      id: 'c2_i2',
      title: 'Motors vs. Servos',
      content: 'In FTC, your mechanisms are powered by two entirely different types of actuators.\n\n**DC Motors** (`DcMotor`)\n• These spin endlessly in full circles.\n• You dictate their SPEED using `setPower(-1.0 to 1.0)`.\n• Useful for: Wheels, high-speed flywheels, massive crane lifts.\n\n**Servos** (`Servo`)\n• These do NOT spin endlessly. They are geared to rotate only within a certain arc (usually 180 degrees).\n• You dictate their exact POSITION using `setPosition(0.0 to 1.0)`.\n• The servo will aggressively use internal power to hold that exact angle against physical resistance.\n• Useful for: Closing a precise claw, flipping a light latch.',
      code: '// Setting a motor to 80% throttle forward\nflywheelMotor.setPower(0.8);\n\n// Setting a servo to its maximum configured physical limit\n// It will move to this angle and HOLD IT tight.\narmGrabberServo.setPosition(1.0);'
    },
    {
      type: 'mission',
      id: 'c2_m1',
      title: 'Controlling The Claw',
      missionType: 'fill',
      prompt: 'Write an if/else structure that uses the A button to open the claw (position 1.0) and the B button to close it (position 0.0).',
      referenceCode: '// Using if / else if creates mutually exclusive actions.\nif (gamepad2.y) {\n    wristServo.setPosition(0.5);\n}',
      template: 'Servo claw = hardwareMap.get(________, "claw");\n\nif (gamepad1.________) {\n    // Open the claw fully\n    claw.________(1.0);\n} else if (gamepad1.________) {\n    // Close the claw tightly\n    claw.________(0.0);\n}',
      answers: ['Servo.class', 'a', 'setPosition', 'b', 'setPosition'],
      hints: [
        'Grab it from the map. It\'s a Servo.',
        'Use button A.',
        'Which method moves a servo? (It is NOT setPower!)',
        'Use button B for the alternate action.',
        'Same method as before.'
      ]
    },

    // Detailed Info 3
    {
      type: 'info',
      id: 'c2_i3',
      title: 'Mirror Symmetry and Arcade Drive',
      content: 'Think about a car: the wheels on the left side are physically mounted mirrored to the wheels on the right side. If you apply `setPower(1.0)` to both sides, the robot will spin in a circle, because one side\'s "forward" is the other side\'s "backward"!\n\nTo fix this permanently, you MUST configure the direction of one side (usually the left) during the INIT phase:\n`leftFrontDrive.setDirection(DcMotor.Direction.REVERSE);`\n\nOnce configured, you can combine joystick inputs to do **Arcade Drive**. This lets a driver control forward/backward AND turning all from a single joystick.\n\n• `forward` = the Y-axis of the stick\n• `turn` = the X-axis of the stick\n• Left wheels power = `forward + turn`\n• Right wheels power = `forward - turn`',
      code: '@Override\npublic void runOpMode() {\n    DcMotor leftMotor = hardwareMap.get(DcMotor.class, "left");\n    DcMotor rightMotor = hardwareMap.get(DcMotor.class, "right");\n    \n    // CRITICAL: Reverse the left motor so the robot drives straight!\n    leftMotor.setDirection(DcMotor.Direction.REVERSE);\n    \n    waitForStart();\n    while (opModeIsActive()) {\n        double forward = -gamepad1.left_stick_y; // Fwd/Back\n        double turn    =  gamepad1.left_stick_x; // Left/Right turn\n        \n        leftMotor.setPower(forward + turn);\n        rightMotor.setPower(forward - turn);\n    }\n}'
    },
    {
      type: 'mission',
      id: 'c2_m2',
      missionType: 'build',
      title: 'Build Arcade Drive from Scratch',
      prompt: 'Write a full Arcade Drive snippet. \n1. Read `forward` from negated left_stick_y \n2. Read `turn` from left_stick_x \n3. Apply `forward + turn` to setPower on a variable named `leftDrive` \n4. Apply `forward - turn` to setPower on a variable named `rightDrive`.',
      referenceCode: 'double forward = -gamepad1.left_stick_y;\ndouble turn = gamepad1.left_stick_x;\n// Now apply it to the motors: left gets added, right gets subtracted.',
      validationRegex: ['left_stick_y', 'left_stick_x', 'setPower']
    },

    { type: 'story', id: 'c2_s3', speaker: 'ZEPHYR', text: 'Gear Atoll hums in absolute synchronization. My motor control is back. You gave me limbs and motion again.' }
  ]
};
