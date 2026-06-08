import { Chapter } from '../../types';

export const chapter6: Chapter = {
  id: 5,
  name: 'State Machines',
  island: 'Logic Gate',
  emoji: '⚙',
  color: '#00f2ff',
  subtitle: 'FSM · Non-blocking TeleOp',
  steps: [
    { 
      type: 'story', 
      id: 'c6_s1', 
      speaker: 'ZEPHYR', 
      text: 'You\'ve reached the advanced installations. Logic Gate is where the chaos of human controls becomes structured and flawless.',
      choices: [
        { label: 'Are linear programs failing?', response: 'Correct. When you write a linear sequence, your robot becomes deaf to the outside world until it finishes the sequence. That is unacceptable in high-level play.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c6_s2', 
      speaker: 'ZEPHYR', 
      text: 'We must not allow our robot to freeze up waiting for operations to finish. Your drivers will need split-second responses. We need a Finite State Machine.' 
    },
    
    // Info 1
    {
      type: 'info',
      id: 'c6_i1',
      title: 'Problem: The Blocking Sleep',
      content: 'When a mechanism involves multiple steps—like extending an arm, waiting for it to reach a position, then dropping a claw—it is tempting to use `sleep()` or `while(isBusy())` in your driver loop.\n\nThe problem? If you freeze the code to wait for the arm, **the robot cannot drive and ignores gamepad commands**. To fix this, you must run everything asynchronously using a State Machine.',
      code: '// BAD: Blocking TeleOp\nif (gamepad1.a) {\n    lift.setTargetPosition(1000);\n    \n    // Freeze: no driving can happen here! The robot is dead to the world.\n    while (lift.isBusy()) { /* waiting */ }\n    \n    claw.setPosition(1.0);\n}'
    },
    {
      type: 'drill',
      id: 'c6_d1',
      question: 'Why are Finite State Machines necessary in TeleOp for multi-step sequences?',
      options: [
        'They drastically increase motor speed by skipping Java compilation.', 
        'Using while(isBusy()) freezes the opMode loop, preventing the code from reading stick inputs to drive the robot.', 
        'Because Java technically requires enums for servos.', 
        'To prevent battery drain on the Control Hub.'
      ],
      answer: 1,
      explanation: 'A state machine remembers what phase of the sequence it is in, but it immediately yields control so the next cycle of the loop can read driving data. The robot can drive and move the arm simultaneously.'
    },

    // Info 2
    {
      type: 'info',
      id: 'c6_i2',
      title: 'Core Rules of FSM',
      content: 'A Finite State Machine (FSM) uses an `enum` to keep track of its current step.\n\nRules of an FSM:\n1. It must remember its state using a variable defined *outside* the main loop.\n2. In the loop, it uses a `switch` statement to check the current state, and ONLY changes state if a specific condition is met (like a timer expiring or a motor reaching its target).\n3. It never waits or loops inside the state. It makes a decision and instantly `break`s so the robot can continue to be driven.',
      code: 'enum LiftState { IDLE, RAISING, DUMPING }\nLiftState liftState = LiftState.IDLE;\n\n// Look at how simple and non-intrusive this is:\nswitch (liftState) {\n    case IDLE:\n        if (gamepad1.y) { \n            lift.setTargetPosition(1000);\n            liftState = LiftState.RAISING; // Trigger the transition without blocking\n        }\n        break;\n}'
    },
    {
      type: 'mission',
      id: 'c6_m1',
      title: 'Create a State Machine',
      missionType: 'fill',
      prompt: 'Complete the FSM for a simple sequence: IDLE -> EXTENDING -> DONE.',
      referenceCode: 'enum LiftState { IDLE, RAISING }\nLiftState state = LiftState.IDLE;\n\nswitch (state) {\n    case IDLE:\n        if (gamepad1.a) state = LiftState.RAISING;\n        break;\n}',
      template: 'enum State { IDLE, ________, DONE }\nState currentState = State.________;\n\nwhile (opModeIsActive()) {\n    switch (________) {\n        case IDLE:\n            if (gamepad1.a) {\n                motor.setTargetPosition(500);\n                currentState = State.________;\n            }\n            break;\n        case EXTENDING:\n            if (!motor.________()) {\n                currentState = State.DONE;\n            }\n            break;\n    }\n}',
      answers: ['EXTENDING', 'IDLE', 'currentState', 'EXTENDING', 'isBusy'],
      hints: [
        'The missing state name used in the switch case.',
        'Usually, initial states begin at IDLE.',
        'What variable are you checking in the switch statement?',
        'Transition to the EXTENDING phase.',
        'Check if the motor is NOT busy anymore.'
      ]
    },

    // Info 3
    {
      type: 'info',
      id: 'c6_i3',
      title: 'Timing Within States',
      content: 'Sometimes you don\'t want to wait on an encoder, but instead want to wait a specific amount of time between actions (like waiting 0.5 seconds for a servo to physically close before moving the arm up).\n\nTo achieve this without using the evil `sleep()` method, we use the FTC `ElapsedTime` timer. \n1. Reset the timer the exact moment you *enter* the new state.\n2. In the next state, check if `timer.seconds()` is greater than your target. If so, move to the next state.',
      code: 'ElapsedTime timer = new ElapsedTime();\n\n// Inside your switch statement:\ncase WAITING_FOR_CLAW:\n    if (timer.seconds() >= 0.5) {\n        lift.setTargetPosition(800);\n        liftState = LiftState.RAISING;\n    }\n    break;'
    },
    {
      type: 'drill',
      id: 'c6_d2',
      question: 'How do you wait for half a second in an FSM without blocking the continuous driving loop?',
      options: [
        'Call Thread.sleep(500) inside the case block.', 
        'Write a while(timer.seconds() < 0.5) loop inside the case block.', 
        'Reset an ElapsedTime variable when entering the state, and use an if(timer.seconds() >= 0.5) to progress to the next state.', 
        'You cannot wait for time in an FSM, you must use encoders.'
      ],
      answer: 2,
      explanation: 'Using an if-statement on a timer allows the rest of the main loop (like driving mechanics!) to continue executing freely hundreds of times a second while you wait for the time condition to be met.'
    },

    { type: 'story', id: 'c6_s3', speaker: 'ZEPHYR', text: 'Pure logic. Clean state transitions. The gate opens for you.' }
  ]
};
