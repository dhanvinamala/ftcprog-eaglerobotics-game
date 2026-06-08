import { Chapter } from '../../types';

export const chapter7: Chapter = {
  id: 6,
  name: 'Subsystem Design',
  island: 'Forge Pinnacle',
  emoji: '🔨',
  color: '#FF9500',
  subtitle: 'OOP · Subsystems · Organization',
  steps: [
    { 
      type: 'story', 
      id: 'c7_s1', 
      speaker: 'ZEPHYR', 
      text: 'Forge Pinnacle. Good code is like a forged blade — structured, modular, and unbreakable.',
      choices: [
        { label: 'My previous code was mostly one giant file.', response: 'That is known as the God Class anti-pattern. When you write thousands of lines into one file to control 8 different mechanisms, bugs hide in the chaos.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c7_s2', 
      speaker: 'ZEPHYR', 
      text: 'We will separate our robot by its physical features: Subsystems. Drivetrain. Intake. Lift. Each gets its own Java file.' 
    },
    
    // Info 1
    {
      type: 'info',
      id: 'c7_i1',
      title: 'Object-Oriented Subsystems',
      content: 'Putting 40 lines of hardware initialization directly in your `runOpMode` gets messy.\n\nInstead, split your robot into Object-Oriented Subsystem classes (e.g., `Drivetrain`, `Intake`, `Lift`). Each subsystem class is exclusively responsible for initializing its own specific hardware components and providing high-level commands, like `lift.raise()`.\n\nBut to search for hardware in the config, a standard Java class needs access to the `HardwareMap`. We pass it in through the Constructor!',
      code: 'public class LiftSubsystem {\n    private DcMotor liftMotor;\n\n    // Constructor requires HardwareMap to find motors\n    public LiftSubsystem(HardwareMap hwMap) {\n        liftMotor = hwMap.get(DcMotor.class, "lift");\n    }\n\n    // Clean, readable command methods\n    public void raise() { liftMotor.setPower(1.0); }\n    public void stop()  { liftMotor.setPower(0.0); }\n}'
    },
    {
      type: 'drill',
      id: 'c7_d1',
      question: 'What crucial SDK object must be passed into the constructor of a Subsystem class so it can initialize its motors?',
      options: [
        'Telemetry', 
        'LinearOpMode', 
        'HardwareMap', 
        'The Gamepad1 object'
      ],
      answer: 2,
      explanation: 'A standard Java class doesn\'t naturally know what an FTC robot is. By passing the `HardwareMap` (hwMap) into the constructor, the class can call `hwMap.get()` to physically link variables to ports on the Control Hub.'
    },

    // Info 2
    {
      type: 'info',
      id: 'c7_i2',
      title: 'Using Subsystems in your OpMode',
      content: 'By abstracting away all the motor declarations and specific configurations, your main `OpMode` becomes incredibly clean and reads like plain English.\n\nYou simply instantiate your subsystem objects at the top, and then call their high-level methods inside the loop. This leaves your main loop to focus purely on the gamepad inputs and state machine logic.',
      code: '@TeleOp(name="ModularBot")\npublic class ModularBot extends LinearOpMode {\n    public void runOpMode() {\n        // Look how clean this setup is!\n        LiftSubsystem lift = new LiftSubsystem(hardwareMap);\n        \n        waitForStart();\n        \n        while (opModeIsActive()) {\n            // The main loop is beautifully empty of hardware map logic\n            if (gamepad1.dpad_up) {\n                 lift.raise();\n            } else {\n                 lift.stop();\n            }\n        }\n    }\n}'
    },
    {
      type: 'mission',
      id: 'c7_m1',
      title: 'Create an Intake Subsystem',
      missionType: 'fill',
      prompt: 'Complete the structure of an IntakeSubsystem class that initializes its own DC Motor and provides a public spin function.',
      referenceCode: 'public class ClawSubsystem {\n    private Servo claw;\n    public ClawSubsystem(HardwareMap hm) {\n        claw = hm.get(Servo.class, "claw");\n    }\n}',
      template: 'public class IntakeSubsystem {\n    private DcMotor intake;\n\n    // Constructor takes the map\n    public IntakeSubsystem(________ hwMap) {\n        // Hardware linking\n        intake = hwMap.________(DcMotor.class, "intake");\n    }\n\n    // A logical control method\n    public void spinIn() {\n        intake.________(1.0);\n    }\n}',
      answers: ['HardwareMap', 'get', 'setPower'],
      hints: [
        'What type of Object is hwMap? (Capitalization matters)',
        'What method looks up the device string?',
        'How do you instruct a DC Motor to spin?'
      ]
    },
    
    // Info 3
    {
      type: 'info',
      id: 'c7_i3',
      title: 'Encapsulation and Security',
      content: 'In Object-Oriented Software design, hardware fields like the `intake` motor variable should be marked `private`. This forces the main `OpMode` to call the public methods (like `spinIn()`) instead of accessing and controlling the raw motor directly.\n\nWhy does this matter? \nIf your robot has a powerful arm that shouldn\'t exceed a limit switch, the subsystem can enforce that physical safeguard directly within its method. If the motor is public, another programmer on your team might accidentally set it to raw power and destroy the casing!',
      code: 'public class ArmSubsystem {\n    private DcMotor arm; // private: hidden from the OpMode!\n    private TouchSensor limitSwitch;\n    \n    public void safetlySetPower(double p) {\n        // Centralized safety check! It intercepts user requests.\n        if (Math.abs(p) > 0 && limitSwitch.isPressed()) {\n             p = 0; // Forcefully halt power if bottomed out\n        } \n        arm.setPower(p);\n    }\n}'
    },
    {
      type: 'drill',
      id: 'c7_d2',
      question: 'Which access modifier should you use for motors inside a subsystem class to prevent the OpMode from controlling them maliciously or breaking safety rules?',
      options: [
        'public', 
        'static', 
        'private', 
        'final'
      ],
      answer: 2,
      explanation: 'Using `private` hides the raw motor variables. To move the mechanism, the OpMode must politely ask the Subsystem using public safeguard functions, which ensures limit switches or constraints are respected globally.'
    },

    { type: 'story', id: 'c7_s3', speaker: 'ZEPHYR', text: 'Modular, clean, refined. With architecture like this, the system scales beautifully without ever crumbling under its own weight.' }
  ]
};
