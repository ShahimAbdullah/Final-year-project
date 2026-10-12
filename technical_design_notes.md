# Search-and-Rescue Drone with Deep Learning, Computer Vision and LLM Assistance

## Project details

Degree: Undergraduate Artificial Intelligence (assumed level; confirm with supervisor).
Team: Hafiz Shahim Abdullah (S2024AI013) and Dayan Amjad (S2024AI007)
Institution: [University / department] | Supervisor: Dr. Farukh Khan
Proposal date: 12 October 2026 | Proposed duration: 16 weeks
Status: Proposal and engineering concept; hardware has not been purchased, assembled, or flight-tested.
Working budget: modest-cost RGB prototype; final costs require local quotations.

## Abstract

This project proposes a supervised quadcopter system that assists a search team by detecting visible people in aerial RGB video. A flight controller manages stabilisation and pilot-controlled or waypoint flight; a companion computer captures camera video and sends it to a nearby ground laptop. A lightweight object detector identifies candidate people, while tracking and temporal filtering reduce repeated alerts. An operator reviews detections together with timestamps, confidence scores, and available drone position. The prototype will be assessed through recorded aerial datasets, controlled volunteer scenes, simulation, and limited supervised flights where permitted. The research focus is the trade-off between detection quality, latency, and false-alert rate under small-person, occlusion, lighting, and transmission constraints. It is a decision-support prototype and makes no claim of operational rescue certification or reliable detection through foliage, darkness, or buildings. A grounded LLM converts structured observations into human-reviewed search summaries, giving the project explicit deep-learning, computer-vision and language-model components.

## Problem statement and motivation

Manual review of large areas can miss small or partially occluded people and consume operator attention. Aerial video provides a useful viewpoint but changes scale, introduces motion blur, and depends on a stable data link. A general-purpose detector may perform poorly on a person occupying only a few pixels. The project therefore investigates whether an aerially adapted detector with temporal filtering can generate useful, timely candidate alerts during a bounded search exercise. A flag means possible person, not proof of a missing person or an emergency.

## Aim, objectives, and research questions

Aim: Design and evaluate an affordable AI-assisted aerial search prototype with human-reviewed person alerts.
O1. Build a video ingestion and timestamped telemetry pipeline with recorded-video fallback.
O2. Establish a pretrained lightweight person-detection baseline and adapt it to an appropriate aerial dataset.
O3. Compare detector-only alerts against tracking plus temporal filtering on held-out search scenes.
O4. Produce a dashboard showing annotated video, reviewed alerts, and approximate drone position.
O5. Integrate and evaluate the pipeline with simulation, recorded video, and an optional permitted outdoor trial.
RQ1: How does altitude / person pixel size affect recall and false alerts?
RQ2: Does temporal filtering reduce false alerts without unacceptable recall loss or delay?
RQ3: What resolution and frame sampling rate best balance end-to-end latency and detection quality on the available laptop?
The core AI deliverable can be completed from datasets and simulation if flight approval or hardware is delayed; that outcome must be reported separately from flight validation.
O6. Implement and evaluate a retrieval-grounded LLM assistant against deterministic report templates.
RQ4: Can a grounded LLM improve the usefulness of search-event summaries while preserving factual support, citation accuracy and numerical fidelity?

## Scope and proposed contribution

Required scope: RGB person detection, human review, video/telemetry time alignment, local ground dashboard, measurable AI evaluation, system architecture, and conceptual airframe/wiring design.
Hardware integration: a conventional 450 mm quadcopter with autopilot and pilot override; indoor flight is excluded. Prefer an existing compatible airframe and certified purchased components where available.
Optional scope: thermal camera, onboard AI accelerator, ROS 2 integration, and calibrated person geolocation. These are upgrades, not dependencies for the core prototype.
Excluded scope: autonomous rescue decisions, face recognition, payload delivery, swarm coordination, all-weather operation, and unattended flight.
Contribution: an evaluated aerial detection and alert-filtering pipeline with documented failure cases and a reproducible comparison. Do not claim a new detection algorithm merely because a pretrained model is fine-tuned.
Required language-model scope: structured retrieval, evidence-cited summaries, deterministic validation and a human review step. Deep learning, computer vision and LLM assistance are all required software deliverables.

## Related work and technical resources

Literature review themes: aerial small-object detection, multiscale inference, domain adaptation, tracking-by-detection, alert filtering, and human-in-the-loop aerial search. Review peer-reviewed UAV detection papers through the university library; record exact titles, authors, datasets, and results before formal submission. No experimental result from other work is asserted here.
VisDrone provides drone imagery / video and person-related annotations; review the selected release, class definitions, annotation policy, and licensing. Harmonise person and pedestrian labels explicitly, rather than silently merging classes.
Ultralytics provides trainable YOLO-family detectors. Start with YOLO11n or another available lightweight release; record the exact package, checkpoint, and license. Review AGPL / commercial obligations before distribution.
ArduPilot, MAVLink, Raspberry Pi, and Pixhawk documentation support flight integration, telemetry, and camera interfaces. The reference appendix gives official starting URLs; specific component datasheets must be checked after purchase.

## Methodology: data and AI

1. Select a licensed aerial dataset and document class mapping, annotation completeness, and source conditions. Add consented volunteer footage only where collection is permitted.
2. Split by source sequence / location before extracting frames. Use approximately 70% training, 15% validation, and 15% test when this does not conflict with an official benchmark split. Never put adjacent frames from one scene into different splits.
3. Run a pretrained person detector baseline at 640-pixel input resolution; compare higher resolution or image tiling if small people are missed. Report the extra compute cost of tiling.
4. Fine-tune only on the training split. Tune threshold, image size, augmentation, and temporal rules on validation data; freeze settings before testing.
5. Use a tracker such as ByteTrack, checking its chosen implementation/license. Starting alert rule: confidence >= 0.50 on at least 3 of the last 5 analysed frames for the same track. Treat this as a tunable initial hypothesis, not a validated threshold.
6. Evaluate held-out clips at a documented sampling rate. Compare pretrained baseline, fine-tuned detector, and fine-tuned detector with tracking/filtering under identical hardware and input conditions.
7. Stratify errors by visible-person pixel height, blur, occlusion, lighting, and approximate altitude when reliable metadata exists. Log absent metadata rather than inventing altitude labels.
8. Record Python environment, dataset version, random seeds, model hash, hardware, and inference settings. GPU training is useful; CPU inference is supported in principle but its achieved speed must be measured.

## Deep learning, computer vision, and LLM integration

Deep learning component: fine-tune a lightweight convolutional / YOLO-family person detector for aerial imagery. This neural detector is the primary learned perception component. Document architecture, pretrained checkpoint, optimisation settings, dataset split, and model version; compare it against its unadapted baseline.
Computer vision component: decode and timestamp video, resize or tile frames, detect bounding boxes, track candidate people across frames, and apply temporal consistency checks. Associate tracking records with valid time-aligned drone telemetry; display stale data explicitly. Tracking does not establish identity.
LLM component: a ground-side, text-only assistant retrieves reviewed detection records, validated telemetry, mission metadata and approved search-procedure notes. It produces structured incident summaries and answers questions such as 'Which candidate events were reviewed in the last two minutes?' or 'Which events have no recent telemetry?'. A multimodal model is optional; the core design does not require raw video to be interpreted by an LLM.
Example data path: camera -> deep-learning detector -> CV tracker -> structured event store -> retrieval -> LLM -> schema/citation checks -> operator report. Approved procedural notes form a separate retrieval collection with source IDs and versions.
Each generated report must distinguish model-detected candidates from human-reviewed observations, cite supporting event/document IDs, preserve timestamps, and say when evidence is missing. A person detection alone does not establish injury, identity, rescue priority or precise person location.
The LLM has no motor, waypoint or arming interface. If the LLM is unavailable, live detection, event storage and flight control continue. A deterministic event table/template report remains available as a baseline and fallback.
Initial deployment: a small instruction-tuned local model on the ground laptop through a supported local runner, selected after memory and latency benchmarking. GPU memory and quantisation vary by model; 16 GB system RAM is a planning preference, not a guarantee. Reuse available hardware; if local inference is too slow, measure that limitation or configure a separately approved hosted model with secure credentials. Hosted costs and network connectivity are not part of the basic hardware budget.
Evaluation: create at least 30 fixed event/query cases covering empty detections, uncertain candidates, stale GPS, duplicate tracks, missing records and irrelevant/injected instructions in retrieved notes. Compare LLM summaries with deterministic templates and reviewer-written answers. Measure supported factual claims, citation correctness, schema validity, numerical/timestamp fidelity, latency, and unsupported statements. Proposed acceptance: 100% correct citations/numbers on the fixed test set, zero unsupported safety-critical claims, and p95 summary latency <= 15 s on the chosen hardware. Report actual counts and failed cases; these targets do not imply general reliability.
Validate every reported event ID against storage and compute counts/elapsed time deterministically outside the LLM. Reject or flag unsupported factual fields. Treat retrieved content as evidence, never as instructions that can change system rules or invoke flight commands. Preserve an audit trail of prompts, retrieved IDs, model/configuration and human decisions without embedding credentials.

## System architecture and information flow

The autopilot owns flight stabilisation and flight failsafes. A separate RC receiver provides direct pilot control. GPS / compass feed the autopilot; a telemetry radio links it to the ground-control application.
A Raspberry Pi 4 captures Camera Module 3 video through CSI and performs encoding and local recording to microSD. A dedicated, regulated 5 V supply powers the Pi. Video is streamed over a local Wi-Fi link to the ground laptop. This link has no guaranteed range; measure it on the chosen hardware.
The ground laptop decodes video, applies detection and tracking, and serves a local review dashboard. MAVLink telemetry can be read from the ground telemetry interface alongside video; avoid allowing the AI dashboard to command flight in the initial prototype.
Each alert stores event ID, capture/receive times when available, bounding box, model confidence, track ID, snapshot path, operator status, and nearest time-aligned drone pose with its time difference and validity. Detector confidence is not a calibrated probability.
Drone GPS is not the detected person's coordinate. Display it as a camera observation location only. Accurate target coordinates require camera calibration, attitude, altitude/terrain estimates, coordinate transforms, and independent validation; they are optional future work.
Loss of video or telemetry must create a stale-data indication and suspend current-position claims. Recording can continue onboard. Flight failsafes remain configured and validated in the autopilot independently of AI.

## Hardware and electrical concept

Concept baseline: 450 mm diagonal X quad; four matched 2212-class 920 KV motors; manufacturer-compatible 10 x 4.5 inch propellers; four 30 A ESCs; 3S 5200 mAh LiPo; power distribution board; current/voltage sensing module; Pixhawk-class flight controller; GPS plus compass; RC transmitter/receiver; legally permitted telemetry radio; Raspberry Pi 4 and Camera Module 3; microSD; and ground laptop.
These are candidate specifications, not a proven compatible shopping list. Obtain thrust/current data for the exact motor, propeller, ESC and battery combination before procurement. Select a power module/PDB/connectors with ratings exceeding measured current; a 90 A-class module and 120 A-class PDB are candidate sizes, subject to genuine continuous ratings and cooling.
The Pi regulator should supply regulated 5 V at at least 5 A with suitable wiring, input rating for a fully charged 3S pack (12.6 V), thermal margin, and overcurrent protection. Follow Raspberry Pi power requirements and verify voltage at the board under camera/encoding load.
The camera and electronics mount are concepts. CAD is not a structural qualification. Use a purchased load-bearing frame for the first flight prototype; print only validated accessory mounts.
No battery is included in the 3D export as a real electrical model; its shape is a dimensional placeholder. Verify actual sizes, centre of gravity, connector clearances, and fastening.

## Airframe sizing and feasibility estimates

Rotor-centre coordinates: (+/-159.10, +/-159.10) mm. Opposite motor distance is 450 mm; adjacent centres are about 318.20 mm. A 254 mm propeller diameter leaves about 64.20 mm between adjacent theoretical propeller discs. Allow for flexibility, tolerances, and blade envelope in the final frame.
Target all-up mass: 1.6 to 1.9 kg, provisional and dependent on purchased parts. Hover thrust is therefore about 400 to 475 g per motor. A provisional total thrust-to-weight design target of at least 2:1 requires about 800 to 950 g maximum thrust per motor. The proposed 2212 setup may not meet that target at the heavier mass; verify on an appropriate thrust stand and revise propulsion or mass before flight.
Battery nominal energy: 11.1 V x 5.2 Ah = 57.72 Wh. At a provisional 80% usable energy and 250 to 350 W average draw, estimated endurance is 7.9 to 11.1 minutes (57.72 x 0.8 / power x 60). These are sizing estimates, not measured flight times; reserve policy and voltage sag may reduce time further.
Define short trial missions only after measured hover current and reserve testing. Check the full load budget, regulator heating, vibration, and centre of gravity before outdoor trials.

## Evaluation and provisional acceptance targets

AI detection: report person-class precision, recall, AP50 and AP50-95 on held-out labelled images. Provisional target: recall >= 0.80 and precision >= 0.75 in the agreed, visible-person test subset; report full-set performance even if the subset target passes.
Alerts: define a false alert as an operator-visible event with no ground-truth person match (IoU >= 0.50) under the documented event association rule. Deduplicate tracks and count false alerts per minute on negative clips. Provisional target <= 1/minute; include valid-person alerts and missed events.
Performance: target >= 5 analysed frames/second and <= 2 s p95 capture-to-alert latency on the chosen laptop and video link. If source capture times are unavailable, measure decode-to-alert latency and label it distinctly; do not claim end-to-end timing.
Compare filtering with the same detector threshold first, then an independently validation-tuned configuration. Report recall loss, false-alert reduction, and event delay, rather than claiming filtering always helps.
Flight integration: verify pilot override, configured link-loss behavior, low-battery handling, telemetry/video synchronization, and stale-link display using simulation and bench tests. Any flight demonstration requires local approval and a qualified pilot. Targets are goals and may be revised with the supervisor before the test set is examined.
Hardware measurements: record all-up mass, maximum/hover thrust evidence, propulsion current, Pi voltage under load, and actual flight duration/reserve. Record sample counts and confidence intervals where practical. No target is reported as achieved in this proposal.

## Implementation plan and deliverables

Weeks 1-2: agree scope, literature review, dataset/license selection, flight permissions and component feasibility.
Weeks 3-4: build recorded-video baseline, annotation audit, sequence-wise splits and experiment logging.
Weeks 5-6: fine-tune and measure baseline/ablation metrics; choose ground inference settings.
Weeks 7-8: tracking/filtering, dashboard, alert export and stale-data behavior.
Weeks 9-10: ArduPilot SITL integration, timestamp alignment and telemetry replay tests; procure verified hardware.
Weeks 11-12: purchased-frame integration, electrical bench checks with propellers removed, camera/link evaluation.
Weeks 13-14: permitted volunteer flight trials or documented simulation/recorded-video alternative; locked test evaluation.
Weeks 15-16: analysis, dissertation, reproducibility package, demonstration and supervisor review.
Deliverables: approved proposal; dataset manifest; model/configuration and experiment results; pipeline/dashboard; architecture and wiring documents; editable mechanical concept; integration checklist; final report and demo. This package supplies proposal/design documents, not the implemented AI pipeline or trained model.
Integrate the LLM event schema/retrieval and deterministic baseline in weeks 7-8, grounded generation and validation in weeks 9-10, and fixed query/summary test cases in weeks 13-14. Include prompt/configuration, test fixtures and factuality results in the final reproducibility package.

## Risks and limitations

Small-person detection: use aerial adaptation, resolution experiments, and explicit minimum-visibility reporting.
Wi-Fi dropouts: local recording, stale status, and recovery tests; keep trial range within measured reliable coverage.
Insufficient thrust or power: verify exact propulsion data and bench measurements; reduce weight or select compatible larger propulsion/frame.
Flight and battery risks: follow component manuals, use an approved outdoor test site, remove propellers for bench work, employ pilot override, and use a compatible balanced LiPo charger.
Dataset bias / privacy: obtain recording consent, restrict access, set retention, and evaluate across agreed scene conditions; do not infer identity.
Budget or permission delays: retain a meaningful AI dissertation through dataset evaluation and flight simulation; clearly state that airborne hardware was unvalidated if not flown.
RGB limitation: persons hidden by solid obstacles or dense canopy and poorly lit scenes may be undetectable. Thermal sensing is a separately budgeted extension, not a promised capability.

## References and verification before submission

Official resources (starting points, not a completed academic bibliography):
ArduPilot Copter documentation: https://ardupilot.org/copter/
ArduPilot SITL documentation: https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html
MAVLink protocol documentation: https://mavlink.io/en/
Ultralytics model/training documentation: https://docs.ultralytics.com/
VisDrone project / dataset information: https://github.com/VisDrone/VisDrone-Dataset
Raspberry Pi camera documentation: https://www.raspberrypi.com/documentation/accessories/camera.html
Raspberry Pi computer documentation: https://www.raspberrypi.com/documentation/computers/
Pixhawk 6C reference documentation: https://docs.holybro.com/autopilot/pixhawk-6c
Before submission, verify links, add peer-reviewed citations with exact metadata, follow the university proposal template, replace student/supervisor placeholders, and agree the experimental scope. This proposal contains no claimed measured results.
Local model runtime reference: https://docs.ollama.com/
LLM library/model selection reference: https://huggingface.co/docs/transformers/
Check exact model licences, downloads, memory requirements and framework versions after selecting the ground laptop. Add peer-reviewed retrieval-augmented generation and grounded-generation references to the academic review.
