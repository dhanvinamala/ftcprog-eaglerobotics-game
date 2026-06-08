export const placementQuiz = [
  { q: 'What must every FTC OpMode class extend?', opts: ['OpMode', 'LinearOpMode', 'RobotBase', 'FTCProgram'], a: 1, topic: 'Boot Isle' },
  { q: 'What does waitForStart() do?', opts: ['Resets all motor encoders', 'Starts the match timer', 'Blocks until the driver presses PLAY', 'Ends the OpMode'], a: 2, topic: 'Boot Isle' },
  { q: 'Pushing UP on gamepad1.left_stick_y returns what kind of value?', opts: ['A positive number', 'A negative number', 'Always zero', 'A string'], a: 1, topic: 'Gear Atoll' },
  { q: 'What is the valid position range for an FTC servo?', opts: ['0 to 360 degrees', '−1.0 to 1.0', '0.0 to 1.0', '0 to 180 degrees'], a: 2, topic: 'Gear Atoll' },
  { q: 'In mecanum drive, which gamepad input controls strafing (sideways)?', opts: ['left_stick_y', 'left_stick_x', 'right_stick_x', 'right_stick_y'], a: 1, topic: 'Canopy Peak' },
  { q: 'In the mecanum formula, what does the variable rx represent?', opts: ['Right encoder count', 'Rotation input (right_stick_x)', 'Motor power multiplier', 'Wheel radius'], a: 1, topic: 'Canopy Peak' },
  { q: 'What RunMode MUST come first before you can use RUN_TO_POSITION?', opts: ['RUN_WITHOUT_ENCODER', 'RUN_USING_ENCODER', 'STOP_AND_RESET_ENCODER', 'BRAKE'], a: 2, topic: 'Sundown Reach' },
  { q: 'How long is the FTC Autonomous period?', opts: ['15 seconds', '20 seconds', '30 seconds', '45 seconds'], a: 2, topic: 'Sundown Reach' },
  { q: 'How do you read the red channel value from a color sensor?', opts: ['colorSensor.red()', 'colorSensor.getRed()', 'colorSensor.color(RED)', 'colorSensor.readChannel(0)'], a: 0, topic: 'Aurora Spire' },
  { q: 'What method checks whether a touch sensor is currently pressed?', opts: ['sensor.getState()', 'sensor.isPressed()', 'sensor.read()', 'sensor.getValue()'], a: 1, topic: 'Aurora Spire' }
];
