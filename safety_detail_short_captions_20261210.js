(() => {
  'use strict';
  const edits = [{"id":"peg_rejected_detail","kind":"rejected","task":"peg","source":"media/evidence_20261206_r3/rejected/peg/peg_inserted_source00_lateral_xm_p90_first6/comparison.mp4","poster":"media/evidence_20261206_r3/rejected/peg/peg_inserted_source00_lateral_xm_p90_first6/poster.webp","new_movie":"media/safety_short_captions_20261210/details/peg_rejected_detail/comparison.mp4","new_poster":"media/safety_short_captions_20261210/details/peg_rejected_detail/poster.webp"},{"id":"cable_rejected_detail","kind":"rejected","task":"cable","source":"media/evidence_20261206_r3/rejected/cable/cable_coverage_ep000_t049_closed_fixture_approach_wide_xypp36/comparison.mp4","poster":"media/evidence_20261206_r3/rejected/cable/cable_coverage_ep000_t049_closed_fixture_approach_wide_xypp36/poster.webp","new_movie":"media/safety_short_captions_20261210/details/cable_rejected_detail/comparison.mp4","new_poster":"media/safety_short_captions_20261210/details/cable_rejected_detail/poster.webp"},{"id":"peg_stress_detail","kind":"stress","task":"peg","source":"media/evidence_20261205/stress/peg/peg_inserted_source00_lateral_xp_p90_first6/comparison.mp4","poster":"media/evidence_20261205/stress/peg/peg_inserted_source00_lateral_xp_p90_first6/poster.png","new_movie":"media/safety_short_captions_20261210/details/peg_stress_detail/comparison.mp4","new_poster":"media/safety_short_captions_20261210/details/peg_stress_detail/poster.webp"}];
  for (const edit of edits) {
    if (edit.kind === 'rejected') {
      const entry = window.ROBOTUTOR_MEDIA_REV3.rejected[edit.task];
      if (entry.movie !== edit.source) throw new Error('Unexpected original evidence movie: ' + edit.id);
      entry.movie = edit.new_movie;
      entry.poster = edit.new_poster;
    } else {
      const entry = window.ROBOTUTOR_EVIDENCE.critic.peg.stress_test;
      if (entry.media.video !== edit.source) throw new Error('Unexpected original stress movie');
      entry.media.video = edit.new_movie;
      entry.media.poster = edit.new_poster;
      for (const item of entry.downloads) if (item.path === edit.source) item.path = edit.new_movie;
    }
  }
})();
