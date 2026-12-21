window.ROBOTUTOR_TOY = {
  "trailLegend": "The moving dots follow the visible gripper reference point in each fixed-camera view. The TCP panel shows paths reconstructed from commands. Its scale bar is in millimeters.",
  "coverage": [
    {
      "id": "toy_coverage_e000_t104_s375",
      "label": "Carry the rabbit",
      "note": "The rabbit moves along almost the same line. A slightly shorter step at F4 widens the gap, which reaches 1.25 mm at F12.",
      "source": "training_archive",
      "evidence_json": "media/toy_20261221/coverage/e000_t104/segment.json",
      "metrics": [
        "Sent to learner",
        "Peak separation  1.25 mm",
        "Grip stays closed"
      ],
      "limitations": "Training archive with one prediction. The lower-left panel enlarges the recording and prediction side by side.",
      "method": {
        "frame": 12,
        "label": "Vary the motion",
        "metric": "Peak separation   1.25 mm at F12",
        "alt": "Carry the rabbit. Recorded view and the two command paths with their 3D separation over time.",
        "src": "media/toy_20261221/coverage/e000_t104/method.webp"
      },
      "strip": "media/toy_20261221/coverage/e000_t104/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/coverage/e000_t104/comparison.mp4",
      "poster": "media/toy_20261221/coverage/e000_t104/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/coverage/e000_t104/real.mp4",
        "constructed": "media/toy_20261221/coverage/e000_t104/constructed.mp4",
        "detail": "media/toy_20261221/coverage/e000_t104/detail.mp4",
        "tcp": "media/toy_20261221/coverage/e000_t104/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/coverage/e000_t104/tracked_comparison.mp4",
        "poster": "media/toy_20261221/coverage/e000_t104/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/coverage/e000_t104/tracked_real.mp4",
          "constructed": "media/toy_20261221/coverage/e000_t104/tracked_constructed.mp4",
          "detail": "media/toy_20261221/coverage/e000_t104/tracked_detail.mp4"
        },
        "description": "The dot follows a visible landmark on the gripper in each fixed-camera view. The lower-left crops show the same points at double scale."
      }
    },
    {
      "id": "toy_coverage_e020_t187_s5350",
      "label": "Approach the handle",
      "note": "The gripper approaches the handle with the fingers open. The traces overlap in places, so the lower chart measures their separation in three dimensions.",
      "source": "training_archive",
      "evidence_json": "media/toy_20261221/coverage/e020_t187/segment.json",
      "metrics": [
        "Sent to learner",
        "Peak separation  1.53 mm",
        "Grip stays open"
      ],
      "limitations": "Training archive with one prediction. The lower-left panel enlarges the recording and prediction side by side.",
      "strip": "media/toy_20261221/coverage/e020_t187/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/coverage/e020_t187/comparison.mp4",
      "poster": "media/toy_20261221/coverage/e020_t187/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/coverage/e020_t187/real.mp4",
        "constructed": "media/toy_20261221/coverage/e020_t187/constructed.mp4",
        "detail": "media/toy_20261221/coverage/e020_t187/detail.mp4",
        "tcp": "media/toy_20261221/coverage/e020_t187/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/coverage/e020_t187/tracked_comparison.mp4",
        "poster": "media/toy_20261221/coverage/e020_t187/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/coverage/e020_t187/tracked_real.mp4",
          "constructed": "media/toy_20261221/coverage/e020_t187/tracked_constructed.mp4",
          "detail": "media/toy_20261221/coverage/e020_t187/tracked_detail.mp4"
        },
        "description": "The dot follows a visible landmark on the gripper in each fixed-camera view. The lower-left crops show the same points at double scale."
      }
    }
  ],
  "earlier": [
    {
      "id": "toy_earlier_e054_t103_early_r12s3j10",
      "label": "Carry toward the drawer",
      "note": "Watch the black fingertip against the pink rabbit. The alternative turns toward the drawer before the operator takes over at F6.",
      "evidence_json": "media/toy_20261221/earlier/e054_t103/segment.json",
      "source": "paired_offline",
      "boundary_frame": 6,
      "metrics": [
        "Takeover at F6",
        "Offset  11.7 → 1.4 mm",
        "Paths rejoin at F10"
      ],
      "method": {
        "frame": 6,
        "label": "Correct sooner",
        "metric": "Offset at takeover   11.7 → 1.4 mm",
        "alt": "Carry toward the drawer at frame 6, next to the two full command paths.",
        "src": "media/toy_20261221/earlier/e054_t103/method.webp"
      },
      "strip": "media/toy_20261221/earlier/e054_t103/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/earlier/e054_t103/comparison.mp4",
      "poster": "media/toy_20261221/earlier/e054_t103/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/earlier/e054_t103/real.mp4",
        "factual": "media/toy_20261221/earlier/e054_t103/factual.mp4",
        "constructed": "media/toy_20261221/earlier/e054_t103/constructed.mp4",
        "tcp": "media/toy_20261221/earlier/e054_t103/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/earlier/e054_t103/tracked_comparison.mp4",
        "poster": "media/toy_20261221/earlier/e054_t103/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/earlier/e054_t103/tracked_real.mp4",
          "factual": "media/toy_20261221/earlier/e054_t103/tracked_factual.mp4",
          "constructed": "media/toy_20261221/earlier/e054_t103/tracked_constructed.mp4"
        },
        "description": "The bright dot follows the visible gripper reference point in the fixed camera. Tracking was checked frame by frame."
      }
    },
    {
      "id": "toy_earlier_e056_t028_early_r12s3j10",
      "label": "Reach for the rabbit",
      "note": "The open fingers approach the toy. At F6 the alternative is already closer to the line between the two endpoints.",
      "evidence_json": "media/toy_20261221/earlier/e056_t028/segment.json",
      "source": "paired_offline",
      "boundary_frame": 6,
      "metrics": [
        "Takeover at F6",
        "Offset  12.3 → 1.5 mm",
        "Paths rejoin at F10"
      ],
      "strip": "media/toy_20261221/earlier/e056_t028/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/earlier/e056_t028/comparison.mp4",
      "poster": "media/toy_20261221/earlier/e056_t028/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/earlier/e056_t028/real.mp4",
        "factual": "media/toy_20261221/earlier/e056_t028/factual.mp4",
        "constructed": "media/toy_20261221/earlier/e056_t028/constructed.mp4",
        "tcp": "media/toy_20261221/earlier/e056_t028/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/earlier/e056_t028/tracked_comparison.mp4",
        "poster": "media/toy_20261221/earlier/e056_t028/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/earlier/e056_t028/tracked_real.mp4",
          "factual": "media/toy_20261221/earlier/e056_t028/tracked_factual.mp4",
          "constructed": "media/toy_20261221/earlier/e056_t028/tracked_constructed.mp4"
        },
        "description": "The bright dot follows the visible gripper reference point in the fixed camera. Tracking was checked frame by frame. Some positions were adjusted by hand where the estimate drifted."
      }
    }
  ],
  "handback": [
    {
      "id": "toy_handback_e039_t254_bridge6_flow",
      "label": "Close the drawer",
      "note": "The gripper is pushing the drawer closed. At the red circle, compare the abrupt change of direction with the smoother transition into the policy.",
      "evidence_json": "media/toy_20261221/handback/e039_t254/segment.json",
      "source": "paired_offline",
      "boundary_frame": 2,
      "metrics": [
        "Handback at F2",
        "Step change  3.75 → 0.19 mm/step",
        "6 transition steps"
      ],
      "limitations": "Step change measures the difference between consecutive 3D displacement vectors. The last four policy commands stay the same.",
      "method": {
        "frame": 2,
        "label": "Return control",
        "metric": "Step change   3.75 → 0.19 mm/step",
        "alt": "Close the drawer at frame 2, next to the two full command paths.",
        "src": "media/toy_20261221/handback/e039_t254/method.webp"
      },
      "strip": "media/toy_20261221/handback/e039_t254/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/handback/e039_t254/comparison.mp4",
      "poster": "media/toy_20261221/handback/e039_t254/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/handback/e039_t254/real.mp4",
        "factual": "media/toy_20261221/handback/e039_t254/factual.mp4",
        "constructed": "media/toy_20261221/handback/e039_t254/constructed.mp4",
        "tcp": "media/toy_20261221/handback/e039_t254/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/handback/e039_t254/tracked_comparison.mp4",
        "poster": "media/toy_20261221/handback/e039_t254/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/handback/e039_t254/tracked_real.mp4",
          "factual": "media/toy_20261221/handback/e039_t254/tracked_factual.mp4",
          "constructed": "media/toy_20261221/handback/e039_t254/tracked_constructed.mp4"
        },
        "description": "The bright dot follows the visible gripper reference point in the fixed camera. Tracking was checked frame by frame."
      }
    },
    {
      "id": "toy_handback_e054_t114_bridge6_extend",
      "label": "Cross the rim",
      "note": "The handback occurs as the rabbit crosses the drawer rim. The first policy movement follows the direction of the last human step.",
      "evidence_json": "media/toy_20261221/handback/e054_t114/segment.json",
      "source": "paired_offline",
      "boundary_frame": 2,
      "metrics": [
        "Handback at F2",
        "Step change  3.88 → 0.09 mm/step",
        "6 transition steps"
      ],
      "limitations": "Step change measures the difference between consecutive 3D displacement vectors. The last four policy commands stay the same.",
      "strip": "media/toy_20261221/handback/e054_t114/sequence.webp",
      "stripWidth": 6958,
      "stripHeight": 856,
      "movie": "media/toy_20261221/handback/e054_t114/comparison.mp4",
      "poster": "media/toy_20261221/handback/e054_t114/poster.webp",
      "downloads": {
        "real": "media/toy_20261221/handback/e054_t114/real.mp4",
        "factual": "media/toy_20261221/handback/e054_t114/factual.mp4",
        "constructed": "media/toy_20261221/handback/e054_t114/constructed.mp4",
        "tcp": "media/toy_20261221/handback/e054_t114/tcp.mp4"
      },
      "tracked": {
        "movie": "media/toy_20261221/handback/e054_t114/tracked_comparison.mp4",
        "poster": "media/toy_20261221/handback/e054_t114/tracked_poster.webp",
        "downloads": {
          "real": "media/toy_20261221/handback/e054_t114/tracked_real.mp4",
          "factual": "media/toy_20261221/handback/e054_t114/tracked_factual.mp4",
          "constructed": "media/toy_20261221/handback/e054_t114/tracked_constructed.mp4"
        },
        "description": "The bright dot follows the visible gripper reference point in the fixed camera. Tracking was checked frame by frame."
      }
    }
  ],
  "teaser": {
    "id": "toy_earlier_e054_t103_early_r12s3j10",
    "title": "Carrying the rabbit",
    "note": "At takeover (frame 6), the commanded path deviates 11.7 mm from a straight line. Earlier correction reduces that to 1.4 mm. Follow the black fingertip against the pink fabric.",
    "images": [
      [
        "media/toy_20261221/earlier/e054_t103/takeover_real.webp",
        "Recorded video at takeover, fixed camera detail with the gripper trail"
      ],
      [
        "media/toy_20261221/earlier/e054_t103/takeover_factual.webp",
        "Prediction · original actions at takeover, fixed camera detail with the gripper trail"
      ],
      [
        "media/toy_20261221/earlier/e054_t103/takeover_constructed.webp",
        "Prediction · constructed actions at takeover, fixed camera detail with the gripper trail"
      ]
    ]
  },
  "safety": [
    {
      "id": "toy_pair_e046_t166_e038_t178",
      "task": "toy",
      "kind": "stage",
      "label": "Release and withdrawal",
      "movie": "media/toy_20261221/safety/toy_pair_e046_t166_e038_t178/comparison.mp4",
      "poster": "media/toy_20261221/safety/toy_pair_e046_t166_e038_t178/poster.webp",
      "threshold": 0.05,
      "score_reference": "recorded_video",
      "retained_score": 0.045813698743386234,
      "rejected_score": 0.09953076716797828,
      "criterion_text": "Mean absolute RGB difference divided by 255 over F1–F12, measured in the 112 × 112 crop around the initial gripper in the fixed view. Retain at or below 5%.",
      "endpoint_tolerance_mm": 0.01,
      "endpoint_checks": {
        "retained": {
          "start_error_mm": 0.0,
          "end_error_mm": 2.842170943040401e-14
        },
        "rejected": {
          "start_error_mm": 0.0,
          "end_error_mm": 7.95651227888113e-15
        }
      },
      "downloads": [
        {
          "role": "retained_recorded",
          "label": "Retained · recording",
          "path": "media/toy_20261221/safety/toy_earlier_e046_t166_early_r12s4j10/real.mp4"
        },
        {
          "role": "retained_prediction",
          "label": "Retained · prediction",
          "path": "media/toy_20261221/safety/toy_earlier_e046_t166_early_r12s4j10/constructed.mp4"
        },
        {
          "role": "retained_tcp",
          "label": "Retained · TCP paths",
          "path": "media/toy_20261221/safety/toy_pair_e046_t166_e038_t178/retained_tcp.mp4"
        },
        {
          "role": "rejected_recorded",
          "label": "Rejected · recording",
          "path": "media/toy_20261221/safety/toy_earlier_e038_t178_early_r12s3j10/real.mp4"
        },
        {
          "role": "rejected_prediction",
          "label": "Rejected · prediction",
          "path": "media/toy_20261221/safety/toy_earlier_e038_t178_early_r12s3j10/constructed.mp4"
        },
        {
          "role": "rejected_tcp",
          "label": "Rejected · TCP paths",
          "path": "media/toy_20261221/safety/toy_pair_e046_t166_e038_t178/rejected_tcp.mp4"
        }
      ],
      "evidence_json": "media/toy_20261221/safety/toy_pair_e046_t166_e038_t178/evidence.json",
      "source_note": "Offline visual screening of alternative action sequences. Scores are measured on the source videos before web compression. They do not represent the training critic, a measured collision, or a physical safety guarantee.",
      "retained_stage": "Withdraw above the rabbit",
      "rejected_stage": "Move past the drawer",
      "retained_explanation": "The open gripper withdraws above the rabbit. The predicted fingertip stays close to the recorded one.",
      "rejected_explanation": "The gripper plate crosses the drawer at a different height. The image difference exceeds the threshold even though the paths rejoin.",
      "peak_tcp_deviation_mm": {
        "retained": 10.562149787621498,
        "rejected": 12.374568149169827
      },
      "evidence_notes": [
        "Both alternatives keep the recorded rotation and gripper commands. Only the intermediate translation changes."
      ],
      "factual_diagnostic": {
        "text": "The original-action predictions also differ from the recordings. The same measurement gives 3.83% for the top row and 5.21% for the bottom row.",
        "downloads": [
          {
            "label": "Retained · original actions",
            "path": "media/toy_20261221/safety/toy_earlier_e046_t166_early_r12s4j10/factual.mp4"
          },
          {
            "label": "Rejected · original actions",
            "path": "media/toy_20261221/safety/toy_earlier_e038_t178_early_r12s3j10/factual.mp4"
          }
        ]
      }
    }
  ]
};
