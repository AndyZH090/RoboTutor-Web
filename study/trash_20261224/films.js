window.ROBOTUTOR_TRASH = {
  "coverage": [
    {
      "id": "trash_coverage_e002_t049_s481",
      "label": "Press the red mark",
      "note": "The closed gripper presses the red mark. The command paths diverge by 3.81 mm as the lid comes down, then finish 1.18 mm apart.",
      "source": "training_archive",
      "metrics": [
        "Sent to learner",
        "Peak separation  3.81 mm",
        "Grip stays closed"
      ],
      "evidence_json": "media/trash_20261224/coverage/e002_t049_s481/segment.json",
      "limitations": "The archive pairs one recording with one prediction. The paths reconstruct commands. Only the original motion was executed.",
      "boundary_frame": null,
      "method": {
        "frame": 7,
        "label": "Vary the motion",
        "metric": "Peak gap   3.81 mm at F7",
        "alt": "Press the red mark. Recorded view alongside both complete command paths.",
        "src": "media/trash_20261224/coverage/e002_t049_s481/method.webp"
      },
      "strip": "media/trash_20261224/coverage/e002_t049_s481/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/trash_20261224/coverage/e002_t049_s481/comparison.mp4",
      "poster": "media/trash_20261224/coverage/e002_t049_s481/poster.webp",
      "downloads": {
        "real": "media/trash_20261224/coverage/e002_t049_s481/real.mp4",
        "constructed": "media/trash_20261224/coverage/e002_t049_s481/constructed.mp4",
        "detail": "media/trash_20261224/coverage/e002_t049_s481/detail.mp4",
        "tcp": "media/trash_20261224/coverage/e002_t049_s481/tcp.mp4"
      },
      "tracked": {
        "movie": "media/trash_20261224/coverage/e002_t049_s481/tracked_comparison.mp4",
        "poster": "media/trash_20261224/coverage/e002_t049_s481/tracked_poster.webp",
        "downloads": {
          "real": "media/trash_20261224/coverage/e002_t049_s481/tracked_real.mp4",
          "constructed": "media/trash_20261224/coverage/e002_t049_s481/tracked_constructed.mp4",
          "detail": "media/trash_20261224/coverage/e002_t049_s481/tracked_detail.mp4"
        },
        "description": "The dots follow the gripper tip in each fixed view. The lower-left crops magnify the same points. The TCP plot shows the commanded motion."
      }
    }
  ],
  "earlier": [
    {
      "id": "trash_earlier_e011_t005_s4200",
      "label": "Approach the raised lid",
      "note": "The operator takes over at F2. RoboTutor starts adjusting the approach two steps earlier. The red circles show a smaller change in direction along the orange path.",
      "source": "training_archive",
      "metrics": [
        "Two steps earlier",
        "Takeover at F2",
        "2.06 → 0.31 mm/step"
      ],
      "evidence_json": "media/trash_20261224/earlier/e011_t005_s4200/segment.json",
      "limitations": "The archive pairs one recording with one prediction. The paths reconstruct commands. Only the original motion was executed.",
      "boundary_frame": 2,
      "method": {
        "frame": 2,
        "label": "Correct sooner",
        "metric": "Step change   2.06 → 0.31 mm/step",
        "alt": "Approach the raised lid. Recorded view alongside both complete command paths.",
        "src": "media/trash_20261224/earlier/e011_t005_s4200/method.webp"
      },
      "strip": "media/trash_20261224/earlier/e011_t005_s4200/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/trash_20261224/earlier/e011_t005_s4200/comparison.mp4",
      "poster": "media/trash_20261224/earlier/e011_t005_s4200/poster.webp",
      "downloads": {
        "real": "media/trash_20261224/earlier/e011_t005_s4200/real.mp4",
        "constructed": "media/trash_20261224/earlier/e011_t005_s4200/constructed.mp4",
        "detail": "media/trash_20261224/earlier/e011_t005_s4200/detail.mp4",
        "tcp": "media/trash_20261224/earlier/e011_t005_s4200/tcp.mp4"
      },
      "tracked": {
        "movie": "media/trash_20261224/earlier/e011_t005_s4200/tracked_comparison.mp4",
        "poster": "media/trash_20261224/earlier/e011_t005_s4200/tracked_poster.webp",
        "downloads": {
          "real": "media/trash_20261224/earlier/e011_t005_s4200/tracked_real.mp4",
          "constructed": "media/trash_20261224/earlier/e011_t005_s4200/tracked_constructed.mp4",
          "detail": "media/trash_20261224/earlier/e011_t005_s4200/tracked_detail.mp4"
        },
        "description": "The dots follow a white tab on the lid in each wrist view. The gripper is outside the fixed camera’s view. The TCP plot shows the commanded motion."
      }
    }
  ],
  "handback": [
    {
      "id": "trash_handback_e054_t086_s4200",
      "label": "Lift off the lid",
      "note": "The operator presses down and the policy lifts away. The red circle marks F2, where the command reverses. The constructed path makes a slightly smaller change in that step.",
      "source": "training_archive",
      "metrics": [
        "Handback at F2",
        "2 human + 10 policy",
        "5.29 → 4.87 mm/step"
      ],
      "evidence_json": "media/trash_20261224/handback/e054_t086_s4200/segment.json",
      "limitations": "The archive pairs one recording with one prediction. The paths reconstruct commands. Only the original motion was executed.",
      "boundary_frame": 2,
      "method": {
        "frame": 2,
        "label": "Return control",
        "metric": "Step change   5.29 → 4.87 mm/step",
        "alt": "Lift off the lid. Recorded view alongside both complete command paths.",
        "src": "media/trash_20261224/handback/e054_t086_s4200/method.webp"
      },
      "strip": "media/trash_20261224/handback/e054_t086_s4200/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/trash_20261224/handback/e054_t086_s4200/comparison.mp4",
      "poster": "media/trash_20261224/handback/e054_t086_s4200/poster.webp",
      "downloads": {
        "real": "media/trash_20261224/handback/e054_t086_s4200/real.mp4",
        "constructed": "media/trash_20261224/handback/e054_t086_s4200/constructed.mp4",
        "detail": "media/trash_20261224/handback/e054_t086_s4200/detail.mp4",
        "tcp": "media/trash_20261224/handback/e054_t086_s4200/tcp.mp4"
      },
      "tracked": {
        "movie": "media/trash_20261224/handback/e054_t086_s4200/tracked_comparison.mp4",
        "poster": "media/trash_20261224/handback/e054_t086_s4200/tracked_poster.webp",
        "downloads": {
          "real": "media/trash_20261224/handback/e054_t086_s4200/tracked_real.mp4",
          "constructed": "media/trash_20261224/handback/e054_t086_s4200/tracked_constructed.mp4",
          "detail": "media/trash_20261224/handback/e054_t086_s4200/tracked_detail.mp4"
        },
        "description": "The dots follow the gripper tip in each fixed view. The lower-left crops magnify the same points. The TCP plot shows the commanded motion."
      }
    }
  ],
  "safety": []
};
