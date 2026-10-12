# Validation plan (future work; not executed)
1. Audit licences, annotations and sequence-wise data split; record image/clip counts and manifests.
2. Evaluate held-out AI baseline and adapted model: AP50, AP50-95, precision, recall; report small-person strata and failure cases.
3. Compare detector-only and filtered event alerts; define event matching, measure false alerts/minute and missed events.
4. Benchmark 640-pixel and higher-resolution/tiling inference, measured FPS and p95 latency on actual laptop.
5. Simulate autopilot missions in ArduPilot SITL; verify manual override and configured battery/link failsafes according to autopilot documentation.
6. Test video/telemetry dropouts and timestamps; distinguish observation position from target position.
7. With propellers REMOVED: inspect polarity/continuity, protected power-up, autopilot connection, motor numbering, direction at low power, Pi regulator voltage/temperature and video transmission.
8. Verify thrust/current data, all-up mass, centre of gravity and structural assembly before adding propellers for any permitted flight.
9. Conduct controlled volunteer trials with a qualified pilot and approved site; record weather, measured altitude, distance, latency and reserve.
10. Freeze test settings, publish actual metrics and limitations. Mark simulation, bench and flight evidence separately.
No software model, wiring hardware or flight behavior has been validated by generating this document package.

11. Test the grounded LLM with >=30 fixed scenarios; verify citations, counts, timestamps, unsupported claims, latency and fallback independently of detector accuracy.
