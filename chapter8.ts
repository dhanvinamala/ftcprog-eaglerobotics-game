import { Chapter } from '../../types';

export const chapter3: Chapter = {
  id: 2,
  name: 'Mecanum Mastery',
  island: 'Canopy Peak',
  emoji: '🎮',
  color: '#FF4ECD',
  subtitle: 'Mecanum Drive · Normalization · Math',
  steps: [
    { 
      type: 'story', 
      id: 'c3_s1', 
      speaker: 'ZEPHYR', 
      text: 'Canopy Peak. The high altitude requires nimbleness. Standard driving won\'t cut it here.',
      choices: [
        { label: 'We need Mecanum wheels.', response: 'Exactly. Rollers mounted at a 45-degree angle. By directing the vectors of four independent wheels, we can glide sideways.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c3_s2', 
      speaker: 'ZEPHYR', 
      text: 'Mecanum wheels allow omnidirectional movement without turning the robot. But the math... get it wrong and the robot will rip its own drivetrain apart.' 
    },

    {
      type: 'info',
      id: 'c3_i1',
      title: 'The Mecanum Formula',
      content: 'Using an Arcade drive for 2 wheels was easy. For 4 specialized mecanum wheels, we map THREE axes of the controller to FOUR motors simultaneously.\n\nThe Inputs:\n• `y` = Forward/Back (from `-gamepad1.left_stick_y`)\n• `x` = Strafe Left/Right (from `gamepad1.left_stick_x`)\n• `rx` = Rotate / Spin (from `gamepad1.right_stick_x`)\n\nThe Physics Formula:\nEach wheel combines these elements using positive or negative addition. If you push the stick right to strafe (`x=1.0`), the front-left and back-right wheels spin forward, while the front-right and back-left wheels spin backward. The forward forces cancel out, leaving ONLY sideways vector force.\n\n• `leftFront = y + x + rx`\n• `leftRear = y - x + rx`\n• `rightFront = y - x - rx`\n• `rightRear = y + x - rx`',
      code: 'double y = -gamepad1.left_stick_y; // Remember to negate! \ndouble x = gamepad1.left_stick_x * 1.1; // Optional: multiply x by 1.1 to counteract imperfect strafing friction\ndouble rx = gamepad1.right_stick_x;\n\n// Compute raw powers for each wheel\ndouble lf = y + x + rx;\ndouble lr = y - x + rx;\ndouble rf = y - x - rx;\ndouble rr = y + x - rx;'
    },
    {
      type: 'drill',
      id: 'c3_d1',
      question: 'Which gamepad input controls pure strafing (moving left/right without rotating the robot)?',
      options: [
        'left_stick_y', 
        'right_stick_y', 
        'left_stick_x', 
        'right_trigger'
      ],
      answer: 2,
      explanation: 'The `left_stick_x` axis maps to the `x` variable in the mecanum formula, applying opposing forces to diagonal wheels to slide the robot precisely left or right.'
    },

    {
      type: 'info',
      id: 'c3_i2',
      title: 'Danger: Power Normalization',
      content: 'Here lies a massive bug that traps rookie teams:\n\nMotors can physically only accept power levels from `-1.0` to `1.0`.\n\nWhat happens if the driver pushes the stick fully Forward (`y = 1.0`) AND fully Right to strafe (`x = 1.0`)?\n\nThe formula computes `leftFront = 1.0 + 1.0 = 2.0`. \nThe SDK will forcefully clip that to `1.0`. \n\nThis ruins the carefully crafted ratio between the four wheels. Your robot will spin out of control diagonally.\n\n**The Solution: Normalization**\nFind the absolute largest output among the four wheels. If it exceeds 1.0, divide ALL the wheels by that maximum number. This perfectly preserves the ratio between them while shrinking them down into the acceptable [-1.0, 1.0] constraint.',
      code: '// 1. Find the highest number out of all 4\ndouble max = Math.max(Math.abs(lf), Math.max(Math.abs(rf), Math.max(Math.abs(lr), Math.abs(rr))));\n\n// 2. If it exceeds 1.0, divide everything by that max\nif (max > 1.0) {\n    lf /= max; // Division assignment operator\n    rf /= max;\n    lr /= max;\n    rr /= max;\n}\n\n// 3. Now it is perfectly safe to apply them to the motors\nleftFrontMotor.setPower(lf);\nrightFrontMotor.setPower(rf);\n...'
    },
    {
      type: 'mission',
      id: 'c3_m1',
      title: 'Scaling Down the Forces',
      missionType: 'fill',
      prompt: 'Complete the math normalization block to divide the calculated motor powers by the single largest value.',
      referenceCode: '// Use Math.abs() to handle negative power levels, then Math.max() chain to find the absolute maximum.',
      template: 'double max = Math.max(Math.________(lf), Math.max(Math.________(rf),\n  Math.max(Math.abs(lr), Math.abs(rr))));\n\nif (max ________ 1.0) {\n    // Normalize all vectors\n    lf /= ________;\n    rf /= ________;\n    lr /= max;\n    rr /= max;\n}',
      answers: ['abs', 'abs', '>', 'max', 'max'],
      hints: [
        'You need the absolute magnitude of the number.',
        'Same method as above.',
        'You only normalize if the maximum is GREATER than 1.0.',
        'Divide it by the largest value you just calculated.',
        'Divide all of them by the exact same variable.'
      ]
    },

    { type: 'story', id: 'c3_s3', speaker: 'ZEPHYR', text: 'Canopy Peak blazes green! I can slide laterally. I can strafe around obstacles. The vectors are balanced flawlessly.' }
  ]
};
