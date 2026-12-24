# RoboTutor evaluation data

These records describe six training runs on five manipulation tasks. The figures use logged operator actions and complete autonomous evaluation batches.

| Task | Training runs | Window | Completed training episodes | Latest eligible autonomous evaluation |
|---|---:|---:|---:|---:|
| Peg insertion | 2 | 40 min | 161 | 13/20 at 40 min |
| Cable clipping | 1 | 40 min | 208 | 10/10 at 40 min |
| Screw assembly | 1 | 60 min | 90 | 8/20 at 60 min |
| PutToy | 1 | 60 min | 73 | 20/20 at 55 min |
| Trash can | 1 | 40 min | 111 | 19/20 at 40 min |

## Training and evaluation

The training clock measures active learner time. Each intervention point covers the five minutes ending at its timestamp. We divide human-controlled steps by all environment steps in episodes that finished in the interval. For peg insertion we pool the steps of two runs. No starting value is added. The last five-minute interval summarizes a different set of episodes than a rolling average over the last five episodes.

Each autonomous evaluation batch contains ten completed trials. We pool recorded successes and trials at a checkpoint, including repeat batches of the same policy. Repeat batches do not increase the number of training runs. At 40 minutes the two peg policies recorded 6/10 and 7/10. At 60 minutes the same screw policy recorded 5/10 and 3/10. At 55 minutes the same PutToy policy recorded 10/10 twice. For Trash can, the 40-minute policy recorded 9/10 and 10/10. The operator labeled lid closure. We excluded five incomplete batches. The plot covers 111 episodes through minute 40. The full training log contains 127 completed episodes, including the later example in the viewer. Trials at different checkpoints need not cover the same runs. A late result does not imply sustained success at other times.

Missing checkpoints have no complete batch. For trials with per-step gripper telemetry we also flag a checkpoint for review if any success label coincides with the gripper remaining open throughout the recorded trial (feedback at or above 0.95). This check is unavailable in older logs without per-step telemetry. The recorded counts are retained in the download. The plotted percentage is blank for all trials at a flagged checkpoint pending review.

| Task | Checkpoint | Recorded successes | Reason for review |
|---|---:|---:|---|
| Screw assembly | 50 min | 5/10 | All five successes lasted 5–11 steps with no recorded closure. |
| Screw assembly | 55 min | 5/10 | All five successes lasted 3–9 steps with no recorded closure. |
| PutToy | 35 min | 35/40 | Five successes in one batch showed no closure, including four trials of 2–3 steps. |

## Generated share of the training data

The six training runs include 250 initial demonstrations, 689 completed robot episodes, and 407 generated clips. All quantities below count transitions, with one transition per control step. We count each of the five demonstration sets once. The two peg runs load the same demonstrations. Human control accounts for 18,916 of the 83,751 online steps and does not add a second copy of a step. Evaluation trials and offline comparisons made for this site are excluded.

| Task | Demonstrations | Online | Generated | Total | Generated share |
|---|---:|---:|---:|---:|---:|
| Peg insertion | 7,206 | 25,209 | 1,836 | 34,251 | 5.36% |
| Cable clipping | 2,999 | 8,383 | 96 | 11,478 | 0.84% |
| Screw assembly | 11,207 | 20,471 | 1,044 | 32,722 | 3.19% |
| PutToy | 13,750 | 19,262 | 1,056 | 34,068 | 3.10% |
| Trash can | 4,241 | 10,426 | 852 | 15,519 | 5.49% |
| All tasks | 39,403 | 83,751 | 4,884 | 128,038 | 3.81% |

## Publication and replay

Each clip is one unique synthetic sample published to the learner, covering 12 transitions. A transition use counts one synthetic slot that entered an update batch. Repeated sampling counts again. Recorded cumulative counters give lower bounds. Sparse batch logs cannot supply exact use counts by family.

| Task | Correction augmentation | Correction recovery | Handback | Clips | Generated draws | Online draws | Online share |
|---|---:|---:|---:|---:|---:|---:|---:|
| Peg insertion | 78 | 39 | 36 | 153 | 969,957 | 12,160,000 | 7.98% |
| Cable clipping | 5 | 2 | 1 | 8 | 693,152 | 9,958,400 | 6.96% |
| Screw assembly | 48 | 24 | 15 | 87 | 680,224 | 8,576,000 | 7.93% |
| PutToy | 46 | 23 | 19 | 88 | 575,815 | 8,371,200 | 6.88% |
| Trash can | 38 | 18 | 15 | 71 | 602,021 | 6,860,800 | 8.77% |
| Total | 215 | 106 | 86 | 407 | 3,521,169 | 45,926,400 | 7.67% |

Online share divides generated draws by the total number of slots in the same online batches. Each learner session reports cumulative counters every 100 batches. We use the final complete block of each session, including both sessions around the peg restart. Unlogged partial blocks are excluded. These counters include 179,400 batches of 256 transitions, of which 156,998 batches contained at least one generated transition. Only inputs to training updates count. A rejected candidate does not count as a generated draw.

Including 5,500 behavior cloning warm-up batches and 2,500 critic calibration batches adds 2,048,000 demonstration draws. The generated share across all recorded training stages is 3,521,169 / 47,974,400 = 7.34%. Pooled percentages use summed counts. The [CSV](trash_20261224/training-shares.csv) separates combined, task and run rows. Use one level at a time. Summing per-run demonstration counts would double-count the shared peg demonstrations.

The [full report](trash_20261224/training-results.json) gives these counts for each task and run. The [earlier report](results.json) listed 2,847,388 generated draws using the final saved interaction milestones for peg and the 40-minute checkpoint for cable. The new report uses the same per-session batch counters for every task to match each numerator to its denominator.

Clip counts cover available publication logs, which can extend past the evaluation window. The peg runs contributed 129 clips by 40 minutes and 24 more before logging ended. All eight cable clips appeared by 5.84 minutes. Replay continued after new publications stopped. The screw and PutToy runs each published four clips after the 60-minute checkpoint. Trash can published 49 clips by 40 minutes and 22 later. The replay timelines show saved milestones. Some counters continued beyond the final milestone.

The four earlier tasks used RECOVER_0, which starts at takeover. Trash can used RECOVER_0 for 16 clips and RECOVER_2 for two. One starts two steps before takeover. The other starts at the first step of an episode, with no earlier step available. The gallery shows the first case. Historical counts do not measure how many clips passed the gallery’s visual screening example. The counts cannot isolate how much each family affected performance.

## Reading the Trash can videos

The three practice examples show recordings and predictions from the training archive. Both TCP paths integrate commands from the same initial pose. The camera dots track an image feature. For the early approach the dots follow the white latch in the wrist view because the gripper is outside the fixed view. At takeover and handback, the displayed change is the norm of the difference between consecutive 3D displacement vectors.

The screening examples use separate offline Cosmos predictions. Each row preserves its recorded start, command endpoint, rotation and gripper commands. The threshold is 5% mean absolute RGB difference over the fixed camera work area, divided by 255 and averaged over frames 1–12. Each download includes the corresponding original-action prediction as a control. A high score may reflect prediction error. These examples cannot establish physical safety or the learned critic’s decision.
