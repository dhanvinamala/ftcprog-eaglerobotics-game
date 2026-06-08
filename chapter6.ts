import { Chapter } from '../../types';

export const chapter1: Chapter = {
  id: 0,
  name: 'Boot Sequence',
  island: 'Boot Isle',
  emoji: '⚡',
  color: '#00D4FF',
  subtitle: 'OpModes · SDK · Telemetry',
  steps: [
    { 
      type: 'story', 
      id: 'c1_s1', 
      speaker: 'ZEPHYR', 
      text: '...rebooting... system failure... Who\'s there?',
      choices: [
        { label: 'I\'m here to help.', response: 'Help? ...yes. I can feel your connection stabilizing my circuits. Please, don\'t leave.' },
        { label: 'What happened to you?', response: 'A surge. A massive system wipe. My core components have been shattered and scattered across the Archipelago.' },
        { label: 'Who are you?', response: 'I am ZEPHYR. The logic core of this Archipelago. Or I was, before I lost everything.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c1_s2', 
      speaker: 'ZEPHYR', 
      text: 'To bring the Archipelago back online, we must rebuild my core from scratch. We\'ll start exactly how any robot starts: with an OpMode. Take your time. Precision matters more than speed here.' 
    },
    
    // Thorough Info 1
    {
      type: 'info',
      id: 'c1_i1',
      title: 'What is an OpMode?',
      content: 'Every single FTC robot program is called an **OpMode**. Think of it as the single script that the robot executes.\n\nThere are two main phases in an FTC match:\n1. **Autonomous:** A 30-second period where the robot moves completely on its own. No controllers allowed.\n2. **TeleOp:** A 2-minute period where drivers use gamepads to control the robot.\n\nYou tell the Robot Controller phone/hub which type of program you are writing using the `@TeleOp` or `@Autonomous` tags (called "annotations") at the very top of your file.\n\nThen, your code lives inside a Java `class` that extends `LinearOpMode`. By extending `LinearOpMode`, your custom file inherits massive amounts of pre-written tools from the FTC SDK—like `hardwareMap`, `telemetry`, and the `gamepad` objects.',
      code: '@TeleOp(name="MyFirstTeleOp")\npublic class MyRobotsCode extends LinearOpMode {\n    // Notice the exact casing of "runOpMode"\n    @Override\n    public void runOpMode() {\n        // Your robot\'s brain lives right here.\n    }\n}'
    },
    {
      type: 'drill',
      id: 'c1_d1',
      question: 'Why do we write `extends LinearOpMode` when creating a new robot program?',
      options: [
        'It tells the Driver Station phone to connect to the robot\'s WiFi.',
        'It inherits essential tools from the FTC SDK, such as hardwareMap and telemetry.', 
        'It is required by Java to make the robot drive faster.', 
        'It automatically configures all the motors on the robot.'
      ],
      answer: 1,
      explanation: 'Inheritance (`extends`) is a core concept in Java. By extending `LinearOpMode`, your class gets instant access to massive libraries of code written by the FTC engineers, saving you from writing thousands of lines of low-level hardware communication.'
    },
    
    // Thorough Info 2
    {
      type: 'info',
      id: 'c1_i2',
      title: 'The Golden Timing Methods',
      content: 'Inside `runOpMode`, you dictate exactly *when* things happen.\n\nBefore a match starts, a driver hits **INIT** on the screen. The code runs everything at the top of your function, and then it hits `waitForStart()`. It freezes there entirely.\n\nOnce the driver hits **PLAY**, the code breaks past `waitForStart()` and immediately enters your `while` loop.\n\nYou should **NEVER** use `while(true)`. Why? If a referee says "STOP THE MACHINES!" and hits the big stop button, `while(true)` ignores it, and your robot keeps driving into a wall. Instead, use `while(opModeIsActive())`. This loop automatically terminates the second the stop button is pressed.',
      code: '@Override\npublic void runOpMode() {\n    // INIT PHASE: The code freezes on the line below\n    waitForStart();\n    \n    // PLAY PHASE: The code rapidly repeats hundreds of times a second\n    while (opModeIsActive()) {\n        // This is where you would put gamepad driving logic\n    }\n}'
    },
    {
      type: 'drill',
      id: 'c1_d2',
      question: 'What is the danger of using a `while(true)` loops in your robot program?',
      options: [
        'It uses up too much RAM and crashes the app.', 
        'It completely ignores the Driver Station\'s STOP button, creating a runaway robot.', 
        'It will not let you use the gamepads inside the loop.', 
        'It creates a syntax error in Java.'
      ],
      answer: 1,
      explanation: 'A `while(true)` loop can only be broken manually. The `opModeIsActive()` method checks the system state on every loop, ensuring that if STOP is pressed, the loop cleanly exits and the robot powers down.'
    },

    // Thorough Info 3
    {
      type: 'info',
      id: 'c1_i3',
      title: 'The Hardware Map',
      content: 'Your code is just text. The robot is metal and wires. The `hardwareMap` is the bridge between them.\n\nWhen you configure an FTC robot on the driver hub, you assign a name (like `"front_left_motor"`) to a specific physical wire port.\n\nIn your code, you use `hardwareMap.get()` to search for that exact text string. If you spell the string wrong or mess up the capitalization, your app will crash the second you press INIT with a dreaded `NullPointerException`.',
      code: 'public void runOpMode() {\n    // Create a variable to hold the reference to the motor\n    DcMotor leftFrontDrive;\n    \n    // Ask the hardwareMap to find the device configured as "left_front"\n    leftFrontDrive = hardwareMap.get(DcMotor.class, "left_front");\n    \n    // Wait for the game to start\n    waitForStart();\n}'
    },
    {
      type: 'mission',
      id: 'c1_m1',
      title: 'Connecting the Hardware',
      missionType: 'fill',
      prompt: 'Initialize a standard drivetrain by grabbing the components out of the hardwareMap. Pay close attention to exactly how the examples formatted the arguments.',
      referenceCode: '// Notice the .class suffix on the type\nDcMotor exampleMotor = hardwareMap.get(DcMotor.class, "example_name");\nServo exampleServo = hardwareMap.get(Servo.class, "example_servo");',
      template: 'DcMotor leftDrive = hardwareMap.________(DcMotor.class, "left_drive");\nDcMotor rightDrive = hardwareMap.________(________, "right_drive");\nServo claw = hardwareMap.get(________, "claw");',
      answers: ['get', 'get', 'DcMotor.class', 'Servo.class'],
      hints: [
        'You need to "get" the device from the map.',
        'You need to "get" this motor too.',
        'What type of CLASS is the rightDrive variable?',
        'Look at what type of object `claw` is instantiated as.'
      ]
    },
    
    // Thorough Info 4
    {
      type: 'info',
      id: 'c1_i4',
      title: 'Telemetry: The Robot\'s Voice',
      content: 'When your robot breaks down mid-match, you cannot plug a monitor into it. The only way the robot can talk to you is through `telemetry` (text printed on the driver\'s phone).\n\nIf you want to know what a sensor is seeing, or what power a motor is at, you use `telemetry.addData("Label", value)` to add it to a queue.\n\nHowever, a massive point of confusion for beginners: `addData` does NOT display the text. It just builds a list. You **must** call `telemetry.update()` at the end of your loop to actually push all the text to the screen at once.',
      code: 'while (opModeIsActive()) {\n    // This queues the data in the background\n    telemetry.addData("System Status", "All running smoothly!");\n    telemetry.addData("Motor Power", leftFrontDrive.getPower());\n    \n    // THIS is the line that actually refreshes the phone screen\n    telemetry.update(); \n}'
    },
    {
      type: 'mission',
      id: 'c1_m2',
      title: 'The Full Boot Sequence',
      missionType: 'fill',
      prompt: 'Construct the absolute fundamental structure of an OpMode. You will use this skeleton for every robot you code.',
      referenceCode: 'None. You must do this from memory. If you get stuck, look at the hints!',
      template: '@TeleOp(name="My First Robot")\npublic class RookieBot extends ________ {\n    @Override\n    public void ________() {\n    \n        // Wait for play to be pressed\n        ________();\n        \n        // Loop rapidly while play is active\n        while (________()) {\n            telemetry.addData("Status", "I am alive!");\n            telemetry.________();\n        }\n    }\n}',
      answers: ['LinearOpMode', 'runOpMode', 'waitForStart', 'opModeIsActive', 'update'],
      hints: [
        'What base class gives you all the tools?',
        'What is the single method that is triggered when you select the program?',
        'How do you freeze the code so it doesn\'t drive before PLAY is pressed?',
        'What condition prevents infinite runaway loops?',
        'How do you force the telemetry data to actually display on the screen?'
      ]
    },
    
    { 
      type: 'story', 
      id: 'c1_s4', 
      speaker: 'ZEPHYR', 
      text: 'Boot sequence accepted. Memory allocation stable. I can read your code natively.' 
    },
    { 
      type: 'story', 
      id: 'c1_s5', 
      speaker: 'ZEPHYR', 
      text: 'This is just the skeleton. Next, we must breathe motion into it. On to Gear Atoll.' 
    }
  ]
};
