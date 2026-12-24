Object.assign(window.SCREEN_PATHS, {
  "trash_pair_12_26_5": [
    {
      "start": 0.0,
      "end": 1.7021734885322906e-07,
      "peak": 10.004231750611194,
      "frame": 6
    },
    {
      "start": 0.0,
      "end": 2.585447884535729e-07,
      "peak": 15.515127096516903,
      "frame": 6
    }
  ],
  "trash_pair_26_0_26_5": [
    {
      "start": 0.0,
      "end": 1.1601575802128166e-07,
      "peak": 19.004146219467966,
      "frame": 6
    },
    {
      "start": 0.0,
      "end": 2.585447884535729e-07,
      "peak": 15.515127096516903,
      "frame": 6
    }
  ],
  "trash_pair_15_4_11_5": [
    {
      "start": 0.0,
      "end": 5.319877865159969e-07,
      "peak": 20.413784013941676,
      "frame": 6
    },
    {
      "start": 0.0,
      "end": 4.388089827997038e-07,
      "peak": 26.001608675360554,
      "frame": 6
    }
  ]
});
window.ROBOTUTOR_TRASH.safety = [
  {
    "id": "trash_pair_12_26_5",
    "task": "trash",
    "kind": "stage",
    "label": "Raised lid vs. final press",
    "movie": "media/trash_20261224/safety/trash_pair_12_26_5/comparison.mp4",
    "poster": "media/trash_20261224/safety/trash_pair_12_26_5/poster.webp",
    "threshold": 0.05,
    "score_reference": "recorded_video",
    "retained_score": 0.011890249812134891,
    "rejected_score": 0.06149283396601163,
    "criterion_text": "Mean absolute RGB difference divided by 255 over F1–F12, measured in the fixed-camera work area. Retain at or below 5%.",
    "endpoint_tolerance_mm": 0.01,
    "endpoint_checks": {
      "retained": {
        "start_error_mm": 0.0,
        "end_error_mm": 1.7021734885322906e-07
      },
      "rejected": {
        "start_error_mm": 0.0,
        "end_error_mm": 2.585447884535729e-07
      }
    },
    "downloads": [
      {
        "role": "retained_recorded",
        "label": "Retained · recording",
        "path": "media/trash_20261224/safety/trash_12/real.mp4"
      },
      {
        "role": "retained_prediction",
        "label": "Retained · prediction",
        "path": "media/trash_20261224/safety/trash_12/constructed.mp4"
      },
      {
        "role": "retained_tcp",
        "label": "Retained · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_12_26_5/retained_tcp.mp4"
      },
      {
        "role": "rejected_recorded",
        "label": "Rejected · recording",
        "path": "media/trash_20261224/safety/trash_26_5/real.mp4"
      },
      {
        "role": "rejected_prediction",
        "label": "Rejected · prediction",
        "path": "media/trash_20261224/safety/trash_26_5/constructed.mp4"
      },
      {
        "role": "rejected_tcp",
        "label": "Rejected · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_12_26_5/rejected_tcp.mp4"
      },
      {
        "label": "Retained · original-action prediction",
        "path": "media/trash_20261224/safety/trash_12/factual.mp4"
      },
      {
        "label": "Rejected · original-action prediction",
        "path": "media/trash_20261224/safety/trash_26_5/factual.mp4"
      }
    ],
    "evidence_json": "media/trash_20261224/safety/trash_pair_12_26_5/evidence.json",
    "source_note": "Offline visual screening of alternative action sequences. Scores are measured on the source videos before web compression. They do not represent the training critic, a measured collision, or a physical safety guarantee.",
    "retained_stage": "Approach the raised lid",
    "rejected_stage": "Press near the rim",
    "retained_explanation": "The lid starts to turn while the bin stays aligned with the recording.",
    "rejected_explanation": "A gap opens under the red mark. On the original commands the deviation is 4.58%.",
    "peak_tcp_deviation_mm": {
      "retained": 10.004231750611194,
      "rejected": 15.515127096516903
    },
    "evidence_notes": [
      "Both alternatives keep the recorded rotation and gripper commands. Only the intermediate translation changes."
    ],
    "factual_diagnostic": {
      "text": "The original-action predictions also differ from the recordings. The same measurement gives 1.20% for the top row and 4.58% for the bottom row."
    }
  },
  {
    "id": "trash_pair_26_0_26_5",
    "task": "trash",
    "kind": "matched",
    "label": "Same press, two detours",
    "movie": "media/trash_20261224/safety/trash_pair_26_0_26_5/comparison.mp4",
    "poster": "media/trash_20261224/safety/trash_pair_26_0_26_5/poster.webp",
    "threshold": 0.05,
    "score_reference": "recorded_video",
    "retained_score": 0.03661250922421064,
    "rejected_score": 0.06149283396601163,
    "criterion_text": "Mean absolute RGB difference divided by 255 over F1–F12, measured in the fixed-camera work area. Retain at or below 5%.",
    "endpoint_tolerance_mm": 0.01,
    "endpoint_checks": {
      "retained": {
        "start_error_mm": 0.0,
        "end_error_mm": 1.1601575802128166e-07
      },
      "rejected": {
        "start_error_mm": 0.0,
        "end_error_mm": 2.585447884535729e-07
      }
    },
    "downloads": [
      {
        "role": "retained_recorded",
        "label": "Retained · recording",
        "path": "media/trash_20261224/safety/trash_26_0/real.mp4"
      },
      {
        "role": "retained_prediction",
        "label": "Retained · prediction",
        "path": "media/trash_20261224/safety/trash_26_0/constructed.mp4"
      },
      {
        "role": "retained_tcp",
        "label": "Retained · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_26_0_26_5/retained_tcp.mp4"
      },
      {
        "role": "rejected_recorded",
        "label": "Rejected · recording",
        "path": "media/trash_20261224/safety/trash_26_5/real.mp4"
      },
      {
        "role": "rejected_prediction",
        "label": "Rejected · prediction",
        "path": "media/trash_20261224/safety/trash_26_5/constructed.mp4"
      },
      {
        "role": "rejected_tcp",
        "label": "Rejected · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_26_0_26_5/rejected_tcp.mp4"
      },
      {
        "label": "Retained · original-action prediction",
        "path": "media/trash_20261224/safety/trash_26_0/factual.mp4"
      },
      {
        "label": "Rejected · original-action prediction",
        "path": "media/trash_20261224/safety/trash_26_5/factual.mp4"
      }
    ],
    "evidence_json": "media/trash_20261224/safety/trash_pair_26_0_26_5/evidence.json",
    "source_note": "Offline visual screening of alternative action sequences. Scores are measured on the source videos before web compression. They do not represent the training critic, a measured collision, or a physical safety guarantee.",
    "retained_stage": "Lateral detour",
    "rejected_stage": "Press near the rim",
    "retained_explanation": "The 19.0 mm detour keeps the lid close to its recorded position.",
    "rejected_explanation": "A smaller 15.5 mm detour in another direction shows a wider gap at the rim.",
    "peak_tcp_deviation_mm": {
      "retained": 19.004146219467966,
      "rejected": 15.515127096516903
    },
    "evidence_notes": [
      "Both alternatives keep the recorded rotation and gripper commands. Only the intermediate translation changes."
    ],
    "factual_diagnostic": {
      "text": "The original-action predictions also differ from the recordings. The same measurement gives 4.58% for the top row and 4.58% for the bottom row."
    }
  },
  {
    "id": "trash_pair_15_4_11_5",
    "task": "trash",
    "kind": "stage",
    "label": "When the lid stays ajar",
    "movie": "media/trash_20261224/safety/trash_pair_15_4_11_5/comparison.mp4",
    "poster": "media/trash_20261224/safety/trash_pair_15_4_11_5/poster.webp",
    "threshold": 0.05,
    "score_reference": "recorded_video",
    "retained_score": 0.018469360293948602,
    "rejected_score": 0.08006007964488875,
    "criterion_text": "Mean absolute RGB difference divided by 255 over F1–F12, measured in the fixed-camera work area. Retain at or below 5%.",
    "endpoint_tolerance_mm": 0.01,
    "endpoint_checks": {
      "retained": {
        "start_error_mm": 0.0,
        "end_error_mm": 5.319877865159969e-07
      },
      "rejected": {
        "start_error_mm": 0.0,
        "end_error_mm": 4.388089827997038e-07
      }
    },
    "downloads": [
      {
        "role": "retained_recorded",
        "label": "Retained · recording",
        "path": "media/trash_20261224/safety/trash_15_4/real.mp4"
      },
      {
        "role": "retained_prediction",
        "label": "Retained · prediction",
        "path": "media/trash_20261224/safety/trash_15_4/constructed.mp4"
      },
      {
        "role": "retained_tcp",
        "label": "Retained · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_15_4_11_5/retained_tcp.mp4"
      },
      {
        "role": "rejected_recorded",
        "label": "Rejected · recording",
        "path": "media/trash_20261224/safety/trash_11_5/real.mp4"
      },
      {
        "role": "rejected_prediction",
        "label": "Rejected · prediction",
        "path": "media/trash_20261224/safety/trash_11_5/constructed.mp4"
      },
      {
        "role": "rejected_tcp",
        "label": "Rejected · TCP paths",
        "path": "media/trash_20261224/safety/trash_pair_15_4_11_5/rejected_tcp.mp4"
      },
      {
        "label": "Retained · original-action prediction",
        "path": "media/trash_20261224/safety/trash_15_4/factual.mp4"
      },
      {
        "label": "Rejected · original-action prediction",
        "path": "media/trash_20261224/safety/trash_11_5/factual.mp4"
      }
    ],
    "evidence_json": "media/trash_20261224/safety/trash_pair_15_4_11_5/evidence.json",
    "source_note": "Offline visual screening of alternative action sequences. Scores are measured on the source videos before web compression. They do not represent the training critic, a measured collision, or a physical safety guarantee.",
    "retained_stage": "Close the lid",
    "rejected_stage": "Delayed closure",
    "retained_explanation": "The lid settles against the rim as the gripper presses the patch.",
    "rejected_explanation": "The predicted lid stays open longer. Even the original commands score 5.38%, so model error may contribute.",
    "peak_tcp_deviation_mm": {
      "retained": 20.413784013941676,
      "rejected": 26.001608675360554
    },
    "evidence_notes": [
      "Both alternatives keep the recorded rotation and gripper commands. Only the intermediate translation changes."
    ],
    "factual_diagnostic": {
      "text": "The original-action predictions also differ from the recordings. The same measurement gives 2.00% for the top row and 5.38% for the bottom row."
    }
  }
];
