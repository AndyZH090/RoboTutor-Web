# RoboTutor

[Visit the project website](https://andyzh090.github.io/RoboTutor-Web/) · [Method](https://andyzh090.github.io/RoboTutor-Web/#method) · [Results](https://andyzh090.github.io/RoboTutor-Web/#results) · [Training data](https://andyzh090.github.io/RoboTutor-Web/#training-usage)

RoboTutor uses a video world model to explore alternative actions around human interventions. This repository contains the interactive research page, selected recordings and predictions, and aggregate evaluation data.

## What to watch

| Task | Example | What to look for |
| --- | --- | --- |
| [Peg insertion](https://andyzh090.github.io/RoboTutor-Web/?task=peg&family=earlier#gallery) | Earlier correction | At frame 6 the alternative has already reduced the offset before the operator takes over. |
| [Cable clipping](https://andyzh090.github.io/RoboTutor-Web/?task=cable&family=coverage#gallery) | Correction augmentation | The cable follows a wider arc under the same grasp. The command paths rejoin. |
| [Screw assembly](https://andyzh090.github.io/RoboTutor-Web/?task=screw&family=handback#gallery) | Handback | Compare the first policy movement after the red circle with the last human movement. |
| [PutToy](https://andyzh090.github.io/RoboTutor-Web/?task=toy&family=handback&trails=1#gallery) | Drawer closure | Compare the change in command direction as the gripper pushes the drawer. |

Select a task on the homepage to play two full training episodes together. Orange intervals indicate human control. Each pair shows two selected successes. [Checkpoint counts](study/checkpoints.csv) cover separate autonomous tests.

The [camera views](https://andyzh090.github.io/RoboTutor-Web/#cameras) pair a wrist image with a fixed image from the same recorded observation. Each pair links to two original 640 × 480 JPEGs. Open a pair for a larger view or download all eight photos in one ZIP.

| Task | Source | Wrist camera | Fixed camera |
| --- | --- | --- | --- |
| Peg insertion | Episode 76, step 97 | [Wrist](study/cameras/peg-insertion-wrist.jpg) | [Fixed](study/cameras/peg-insertion-fixed.jpg) |
| Cable clipping | Human demonstration 1, step 60 | [Wrist](study/cameras/cable-clipping-wrist.jpg) | [Fixed](study/cameras/cable-clipping-fixed.jpg) |
| Screw assembly | Episode 68, step 192 | [Wrist](study/cameras/screw-assembly-wrist.jpg) | [Fixed](study/cameras/screw-assembly-fixed.jpg) |
| PutToy | Episode 35, step 153 | [Wrist](study/cameras/puttoy-wrist.jpg) | [Fixed](study/cameras/puttoy-fixed.jpg) |

The action viewer provides the initial observation and 12 future steps. Its TCP paths come from commands. Gripper trails estimate positions in the camera image. The offline image-deviation screen illustrates a reason to reject a prediction. The learned critic used in training made a separate decision.

## Data and playback

- [Evaluation protocol and data limitations](study/data-notes.md)
- [Generated data shares by task and run](study/training-shares.csv)
- [Training and evaluation records](study/training-results.json)
- [Episode timings and intervention intervals](study/outcomes.json)
- [Model and training diagram](figures/overview.png)
- [Earlier version of the site](https://andyzh090.github.io/RoboTutor-Web/archive-20261215.html)

The [training data view](https://andyzh090.github.io/RoboTutor-Web/#training-usage) compares the share of generated steps in the source data with their share of online update draws. The five runs contain 4,032 generated steps among 112,519 recorded transitions (3.58%). Repeated draws account for 2,919,148 of 39,065,600 online training inputs (7.47%). These percentages describe data usage. A controlled comparison is needed to estimate the change in performance caused by augmentation.

Serve the repository root with a static HTTP server, for example `python3 -m http.server 8000`. Open [the local page](http://localhost:8000/). No build, model weights or robot connection are required. The current site starts at `index.html` and uses the scripts and styles in `study/`. The [Manrope font license](study/OFL.txt) accompanies the local font.
