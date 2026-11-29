(() => {
    window.Portfolio.modules.initTheme();
    window.Portfolio.modules.initBackground();

    const projects = {
        'voice-assistant': {
            title: 'ROS 2 Offline Voice Assistant',
            repo: 'https://github.com/HmueGyi/LLM_ROS2',
            summary: 'A fully offline voice assistant that listens, reasons with a local language model, and speaks back with interruption support.',
            tags: ['ROS 2', 'Ollama', 'Vosk', 'Piper TTS', 'Voice Activity Detection'],
            sections: [
                {
                    heading: 'Overview',
                    paragraphs: [
                        'Kilo Bot is a ROS 2 voice assistant built to keep the conversation on the local machine. It combines speech recognition, a local Llama model, and text-to-speech in one voice loop.'
                    ]
                },
                {
                    heading: 'How it works',
                    bullets: [
                        'Vosk converts the live microphone input into text.',
                        'The ROS 2 Python node sends the text to a Llama model served locally by Ollama.',
                        'Piper turns the generated response into speech and streams it back to the user.',
                        'Voice activity detection notices when the user starts speaking and can interrupt playback.'
                    ]
                },
                {
                    heading: 'What it demonstrates',
                    paragraphs: [
                        'The project brings local language-model inference and real-time audio together through a ROS 2 node. Responses can be spoken paragraph by paragraph, so the assistant can begin replying before the full response is ready.'
                    ]
                }
            ]
        },
        'facial-emotion': {
            title: 'Facial Emotion Detection',
            repo: 'https://github.com/HmueGyi/6_facial_detection',
            image: 'https://raw.githubusercontent.com/HmueGyi/6_facial_detection/main/results/random_validation_prediction.png',
            imageAlt: 'Example facial emotion classification results from the project',
            summary: 'A webcam-based computer-vision project that detects faces and classifies facial expressions in real time.',
            tags: ['MediaPipe', 'PyTorch', 'EfficientNet-V2-S', 'OpenCV'],
            sections: [
                {
                    heading: 'Overview',
                    paragraphs: [
                        'The application uses MediaPipe to locate faces in a webcam frame, then passes each detected face to an EfficientNet-V2-S classifier built with PyTorch. The displayed result updates as new frames arrive.'
                    ]
                },
                {
                    heading: 'Model and training',
                    paragraphs: [
                        'The repository includes a training notebook for the emotion classifier, a local webcam inference script, and evaluation outputs. Training can be performed in Kaggle with a GPU, while the webcam application can run locally.'
                    ]
                },
                {
                    heading: 'Recognition labels',
                    paragraphs: [
                        'The current model is configured for six expression labels: angry, happy, neutral, sad, surprised, and tired. The repository also includes loss and accuracy plots, a confusion matrix, and sample validation predictions.'
                    ]
                }
            ]
        },
        'two-wheel-robot': {
            title: 'Two-Wheel Robot Gazebo Simulation',
            repo: 'https://github.com/HmueGyi/two_wheels_ros/tree/main',
            image: 'https://raw.githubusercontent.com/HmueGyi/two_wheels_ros/main/assets/photo4.png',
            imageAlt: 'Two-wheel robot simulation shown in Gazebo and RViz',
            summary: 'A ROS 2 Humble differential-drive robot simulation built with Gazebo Harmonic, sensor plugins, and RViz.',
            tags: ['ROS 2 Humble', 'Gazebo Harmonic', 'Xacro', 'LiDAR', 'IMU', 'RViz'],
            sections: [
                {
                    heading: 'Overview',
                    paragraphs: [
                        'This project brings up a two-wheel robot in Gazebo Harmonic. The robot description is written with Xacro and includes two driven wheels, a front caster, a GPU LiDAR, and an IMU.'
                    ]
                },
                {
                    heading: 'Simulation and control flow',
                    paragraphs: [
                        'A ROS 2 launch file starts Gazebo, spawns the robot, and brings up the ROS–Gazebo bridge, command multiplexer, and RViz. Keyboard teleoperation sends velocity commands through twist_mux and the bridge to Gazebo’s DiffDrive plugin.'
                    ]
                },
                {
                    heading: 'Sensors and visualization',
                    bullets: [
                        'GPU LiDAR publishes scan data to the ROS 2 /scan topic.',
                        'The IMU publishes orientation and acceleration data to /imu.',
                        'Odometry, joint states, and transforms are bridged for ROS tools.',
                        'RViz displays the robot model and sensor data alongside the simulation.'
                    ]
                }
            ]
        },
        'vlm-captioning': {
            title: 'Local VLM Image Captioning',
            repo: 'https://github.com/HmueGyi/VLM-image-captioning',
            image: 'https://raw.githubusercontent.com/HmueGyi/VLM-image-captioning/main/assets/photo1.jpg',
            imageAlt: 'Example input image used to try vision-language models',
            summary: 'A local vision-language toolkit for asking questions about still images, webcam frames, and live video.',
            tags: ['Vision-Language Models', 'Transformers', 'ONNX Runtime', 'llama.cpp', 'Web UI'],
            sections: [
                {
                    heading: 'Overview',
                    paragraphs: [
                        'This project provides scripts and a browser interface for experimenting with vision-language models locally. It supports image questions and live camera input, while keeping inference on the local machine.'
                    ]
                },
                {
                    heading: 'Inference modes',
                    bullets: [
                        'Run a single-image test to check a model and prompt.',
                        'Use a webcam and send frames for interactive questions.',
                        'Stream frames continuously for live visual interaction.',
                        'Open the Web UI to use the browser camera with the local backend.'
                    ]
                },
                {
                    heading: 'Runtime options',
                    paragraphs: [
                        'The repository includes paths for Hugging Face Transformers, ONNX Runtime, and llama.cpp. The llama.cpp server is used by the advanced streaming and Web UI modes; setup scripts are included for Linux and Windows.'
                    ]
                }
            ]
        },
        'onnx-detection': {
            title: 'YOLO Object Detection with ONNX',
            repo: 'https://github.com/HmueGyi/ONNX_Object_Detection',
            summary: 'Run YOLOv8 object detection on still images, video files, and a live webcam with ONNX or PyTorch models.',
            tags: ['YOLOv8', 'ONNX', 'PyTorch', 'OpenCV', 'CPU / CUDA'],
            sections: [
                {
                    heading: 'Overview',
                    paragraphs: [
                        'The project packages image, video, and webcam detection scripts around YOLOv8 models. It supports both ONNX models for optimized inference and PyTorch model files.'
                    ]
                },
                {
                    heading: 'Ways to use it',
                    bullets: [
                        'Run detection on an image and view or save the annotated result.',
                        'Process a video file, with an option to save the output video.',
                        'Use a webcam for live detection and save snapshots when needed.'
                    ]
                },
                {
                    heading: 'Setup options',
                    paragraphs: [
                        'Setup instructions cover virtual environments and Conda, with CPU and GPU installation choices. ONNX Runtime can be used for ONNX models, while PyTorch model files use the Ultralytics package.'
                    ]
                }
            ]
        }
    };

    const title = document.getElementById('projectTitle');
    const summary = document.getElementById('projectSummary');
    const image = document.getElementById('projectImage');
    const tags = document.getElementById('projectTags');
    const content = document.getElementById('projectContent');
    const project = projects[new URLSearchParams(window.location.search).get('project')];

    function appendTextBlock(parent, tagName, text) {
        const element = document.createElement(tagName);
        element.textContent = text;
        parent.appendChild(element);
    }

    if (!project) {
        document.title = 'Project Not Found — Hmue Set San';
        title.textContent = 'Project not found';
        summary.textContent = 'This project link is missing or no longer available.';
        appendTextBlock(content, 'p', 'Return to the portfolio to choose a project.');
    } else {
        document.title = `${project.title} — Hmue Set San`;
        title.textContent = project.title;
        summary.textContent = project.summary;

        if (project.image) {
            image.src = project.image;
            image.alt = project.imageAlt;
            image.hidden = false;
            image.addEventListener('error', () => {
                image.hidden = true;
            }, { once: true });
        }

        project.tags.forEach(tag => appendTextBlock(tags, 'li', tag));

        project.sections.forEach(section => {
            const sectionElement = document.createElement('section');
            sectionElement.className = 'project-detail-section';
            appendTextBlock(sectionElement, 'h2', section.heading);
            (section.paragraphs || []).forEach(paragraph => appendTextBlock(sectionElement, 'p', paragraph));

            if (section.bullets?.length) {
                const list = document.createElement('ul');
                section.bullets.forEach(item => appendTextBlock(list, 'li', item));
                sectionElement.appendChild(list);
            }

            content.appendChild(sectionElement);
        });

        const bottomActions = document.createElement('div');
        bottomActions.className = 'project-detail-bottom-actions';

        const viewProject = document.createElement('a');
        viewProject.className = 'btn project-view-button';
        viewProject.href = project.repo;
        viewProject.target = '_blank';
        viewProject.rel = 'noopener noreferrer';
        viewProject.append(document.createTextNode('View Project '));
        const externalArrow = document.createElement('span');
        externalArrow.className = 'project-button-arrow';
        externalArrow.setAttribute('aria-hidden', 'true');
        externalArrow.textContent = '↗';
        viewProject.appendChild(externalArrow);

        const backToPortfolio = document.createElement('a');
        backToPortfolio.className = 'btn ghost project-back-secondary';
        backToPortfolio.href = 'index.html#projects';
        const backArrow = document.createElement('span');
        backArrow.className = 'project-button-arrow';
        backArrow.setAttribute('aria-hidden', 'true');
        backArrow.textContent = '←';
        backToPortfolio.append(backArrow, document.createTextNode(' Back to Portfolio'));

        bottomActions.append(viewProject, backToPortfolio);
        content.appendChild(bottomActions);

    }
})();
