import { Chapter } from '../../types';

export const chapter9: Chapter = {
  id: 8,
  name: 'Vision Systems',
  island: 'Optic Ridge',
  emoji: '🧿',
  color: '#FF6B6B',
  subtitle: 'AprilTags · OpenCV',
  steps: [
    { 
      type: 'story', 
      id: 'c9_s1', 
      speaker: 'ZEPHYR', 
      text: 'Optic Ridge. The eyes of the Archipelago. Let\'s give your robot actual vision.',
      choices: [
        { label: 'We have distance sensors already.', response: 'A touch sensor tells you if you hit a wall. A distance laser tells you how far the wall is. But Vision? Vision tells you WHAT that wall is made of. It provides absolute context.' }
      ]
    },
    { 
      type: 'story', 
      id: 'c9_s2', 
      speaker: 'ZEPHYR', 
      text: 'FTC now relies heavily on AprilTags for absolute spatial reasoning.' 
    },
    
    // Info 1
    {
      type: 'info',
      id: 'c9_i1',
      title: 'AprilTags and Camera Spatials',
      content: 'AprilTags are 2D barcodes placed around the FTC field on key obstacles and scoring backdrops. When a standardized webcam sees one, the underlying FTC VisionPortal algorithm automatically measures not just the tag ID number, but its EXACT 3D physical position relative to the camera lens!\n\nThis is a monumental paradigm shift. Because the algorithm knows the literal manufactured size of the target printed barcode, it infers the exact 3D distance by studying the skew and perspective distortion of its 4 corners.',
      code: 'for (AprilTagDetection tag : aprilTag.getDetections()) {\n    if (tag.metadata != null) {\n        telemetry.addData("Tag ID", tag.id);\n        \n        // The absolute magic: reading X/Y spatial offset to auto-align!\n        telemetry.addData("X distance (Left/Right offset)", tag.ftcPose.x);\n        telemetry.addData("Y distance (Forward offset)", tag.ftcPose.y);\n        telemetry.addData("Yaw angle", tag.ftcPose.yaw);\n    }\n}'
    },
    {
      type: 'drill',
      id: 'c9_d1',
      question: 'What critical information does an AprilTag primarily provide in FTC that makes it so powerful for alignment?',
      options: [
        'The exact color of the scoring alliance.', 
        'Audio signals and beeps over USB.', 
        'The tag\'s ID number AND its complete 3D Pose (distance, yaw, pitch) relative to the camera lens.', 
        'The maximum RPM speed limits of the field.'
      ],
      answer: 2,
      explanation: 'AprilTags are revolutionary because they don\'t just tell you "I see tag 4". They tell you "Tag 4 is exactly 14.5 inches forward, 2.1 inches left, and tilted 5 degrees." This allows you to auto-align the chassis flawlessly.'
    },

    // Info 2
    {
      type: 'info',
      id: 'c9_i2',
      title: 'OpenCV Colorspaces',
      content: 'Sometimes you don\'t have AprilTags. When looking for random, non-AprilTag game elements (like a red rubber block or cone on the floor), you use an EasyOpenCV Pipeline. \n\nInstead of hunting through standard RGB colors, elite teams immediately convert the image to HSV or YCbCr colorspaces.\n\nWhy? Because RGB inherently blends lighting and shadow into every single pixel. In YCbCr, the Cr channel isolates pure CHROMINANCE RED distinctively, entirely separating the color data from how bright or dark the stadium lighting is!',
      code: 'public Mat processFrame(Mat input) {\n    // 1. Convert standard RGB to YCbCr Colorspace\n    Imgproc.cvtColor(input, testMat, Imgproc.COLOR_RGB2YCrCb);\n    \n    // 2. Focus ONLY on the Cr (Red delta) channel which isolates redness\n    Core.extractChannel(testMat, redChannel, 1);\n    \n    // 3. Detect if the targeted game element is inside our mathematical bounding box\n    Scalar avg = Core.mean(new Mat(redChannel, searchBox));\n    \n    return input; // Display feed normally\n}'
    },
    {
      type: 'drill',
      id: 'c9_d2',
      question: 'Why do software teams consistently convert the webcam image from RGB to YCrCb or HSV colorspaces for object detection algorithms?',
      options: [
        'It lowers the memory footprint on the Control Hub.', 
        'Because RGB violently merges light brightness into color values making it unreliable in shadow; alternative spaces separate raw color from luminance directly.', 
        'Because Android webcams are mounted sideways by default.', 
        'It automatically imposes AprilTag reading rules on shapes.'
      ],
      answer: 1,
      explanation: 'Field shadows make RGB values fluctuate wildly. A red block in darkness might read as `100` Red. In light it might read as `255` Red. Isolating the chrominance or hue channels allows your algorithm to find the literal red colored object flawlessly regardless of venue lighting.'
    },

    {
      type: 'mission',
      id: 'c9_m1',
      title: 'Read Tag Pose',
      missionType: 'fill',
      prompt: 'Extract the absolute X and Y distance values from an AprilTag detection result object.',
      referenceCode: 'for (AprilTagDetection d : april.getDetections()) {\n   telemetry.addData("ID", d.id);\n   double locX = d.ftcPose.x;\n}',
      template: 'for (AprilTagDetection tag : aprilTag.________()) {\n    \n    // Fetch the spatial orientation measurements\n    double distanceX = tag.ftcPose.________;\n    double distanceY = tag.________.y;\n    \n    // Log the numerical ID of the tag itself\n    telemetry.addData("ID", tag.________);\n}',
      answers: ['getDetections', 'x', 'ftcPose', 'id'],
      hints: [
        'Call the method that fetches the list of seen tags.',
        'The variable that holds lateral distance.',
        'The sub-object that contains x, y, and yaw data.',
        'The variable holding the numerical identification.'
      ]
    },
    
    { type: 'story', id: 'c9_s3', speaker: 'ZEPHYR', text: 'Vision calibrated perfectly. You don\'t just sense the world anymore. You understand it.' }
  ]
};
