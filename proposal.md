# AI-Assisted Search-and-Rescue Drone

Deep Learning, Computer Vision and Evidence-Grounded LLM Reporting

FYP-I Project Proposal

**Class:** BS AI

**Semester:** 6th

**Team:** Hafiz Shahim Abdullah (S2024AI013); Dayan Amjad (S2024AI007)

**Supervisor:** Dr. Farukh Khan

**Date:** 12 October 2026

## Abstract

This project proposes a supervised aerial search prototype that combines deep learning, computer vision and a large language model (LLM) to support the identification and review of visible people in RGB drone video. A lightweight detector will be adapted to aerial imagery, while tracking and temporal filtering will reduce repeated candidate alerts. Timestamped observations and valid drone telemetry will be stored as structured evidence. A ground-side LLM will retrieve these records and approved procedure notes to generate source-cited summaries for human review. Flight stabilisation, pilot override and vehicle failsafes will remain independent of the AI pipeline. Evaluation will compare pretrained and adapted detectors, detector-only and filtered alerts, and grounded LLM summaries against deterministic reports. The intended outcome is a reproducible decision-support prototype with measured perception quality, response latency and reporting fidelity. Hardware and supervised flight trials will follow component compatibility checks and applicable approvals. All numerical thresholds in this proposal are prospective acceptance targets.

## 1. Problem and Objectives

### 1.1 Background and domain concepts

Aerial RGB imagery can help search teams review open areas, but people may appear very small or partially occluded. Deep learning supplies a person detector; computer vision tracks detections across frames; an LLM converts structured observations into evidence-cited summaries. The flight controller handles stabilisation independently of these AI components.
### 1.2 Problem statement and justification

Manual video review consumes attention, while generic detectors can miss small people or generate false alerts. Search teams also need concise reports that preserve uncertainty. This project will evaluate an aerially adapted detection and tracking pipeline, with a grounded LLM assistant that cites recorded evidence and leaves final judgement to an operator.
### 1.3 Aim and objectives

Design and evaluate an AI-assisted drone prototype for visible-person search in controlled outdoor scenes. Establish and fine-tune a pretrained aerial person detector; add tracking and temporal filtering; synchronise video events with valid drone observation telemetry; implement an operator dashboard; and evaluate grounded LLM reporting against deterministic templates.
### 1.4 Research questions

How do person pixel size and image resolution affect precision and recall? Does temporal filtering reduce false alerts without excessive recall loss or delay? Can an evidence-grounded LLM produce useful summaries while preserving factual support, citations, counts and timestamps?

### Research methodology and experiment design
Use an appropriately licensed aerial dataset such as VisDrone [2], documenting annotation quality and person/pedestrian class mapping. Partition data by source sequence or location before extracting frames to avoid leakage from adjacent video frames; retain official benchmark partitions where applicable. Start with a pretrained lightweight YOLO-family model, drawing on the real-time detection formulation in [1], and fine-tune using training data only. Select image size, thresholds and temporal rules on validation data before freezing the held-out test configuration.

Evaluate detection alone and detection with tracking under identical input conditions. ByteTrack [3] is a candidate association method; its implementation and licence will be checked. Measure precision, recall, AP50, AP50–95 and person-size-specific errors. Define event matching and track deduplication before measuring false alerts per minute, missed events and event delay. Report processed frame rate and p95 latency under concurrent CV and LLM load.

For grounded reporting, retrieve mission-scoped records and approved notes using stable event/source identifiers. The design draws on retrieval-augmented generation [4], while using structured records and deterministic calculations for counts and elapsed time. Evaluate at least 30 fixed scenarios, including missing events, stale GPS, duplicate tracks, invalid citations, incorrect numbers and irrelevant instructions in retrieved text. Keep prompt-development cases separate from reporting test cases. Schema validity alone does not establish narrative factuality; check every factual claim against the retrieved evidence and record failures.

Simulation, bench and flight results will be reported separately. If permitted flight trials cannot be completed, the final report will explicitly limit its claims to the validated recorded-video and simulation workflow.

## 2. Scope and Modules

### 2.1 In scope

RGB person detection, tracking, candidate alerts, human review, a structured event store, telemetry association, an LLM summary/query interface, flight simulation, and conceptual wiring and mechanical designs. A purchased 450 mm-class frame is preferred for the first hardware prototype. Limited supervised flight trials are conditional on compatible hardware, an approved site and flight permission.
### 2.2 Out of scope and limitations

No face recognition, diagnosis of injury, autonomous rescue decisions, delivery or swarm functions. Thermal sensing and precise target geolocation are optional future work. RGB cannot reliably observe people behind solid obstacles or dense canopy. Drone GPS is the camera observation location, not the detected person's coordinate. Wi-Fi range, small-object performance and flight endurance must be measured.
### 2.3 Provisional success criteria

Person-class recall >=0.80 and precision >=0.75 on a pre-agreed visible-person subset, while reporting full held-out performance and AP50/AP50-95. Candidate false alerts <=1/minute on negative clips. Processing >=5 analysed frames/second and p95 capture-to-alert latency <=2 seconds on selected hardware; label decode-to-alert separately when capture time is unavailable.
For at least 30 fixed LLM cases: all event/source citations and numerical facts correct, no unsupported safety-critical claims, and p95 report latency <=15 seconds. These are proposed targets, not measured results. Report failures and sample counts.
### 2.4 Modules and proposed work division

Hafiz Shahim Abdullah (S2024AI013): aerial dataset audit and sequence-wise split, deep-learning baseline/fine-tuning, tracking/filtering, detection metrics and visual dashboard.
Dayan Amjad (S2024AI007): grounded LLM retrieval/reporting, event storage and schema checks, telemetry/simulation integration and wiring/mechanical documentation.
Shared: requirements, hardware compatibility review, approved experiments, system integration, dissertation and defence. Confirm this proposed division with both team members and the supervisor.

### Acceptance and evaluation matrix
| Component | Measurement | Proposed acceptance target |
|---|---|---|
| Person detection | Precision / recall on agreed visible-person subset | Precision ≥0.75; recall ≥0.80; also report full-set AP and errors |
| Candidate alerts | False events on labelled negative clips | ≤1 false alert/minute, with deduplication rule documented |
| Processing | Analysed frames / second | ≥5 FPS on the selected ground laptop |
| Alert delay | p95 capture-to-alert latency | ≤2 s; identify decode-only measurements separately |
| Grounded reporting | Citations and numerical facts in ≥30 fixed cases | All citations/counts/times correct; disclose every failure |
| LLM responsiveness | p95 request-to-summary latency | ≤15 s on selected hardware |
| Flight integration | Simulation and bench evidence | Pilot override, stale-data indication and configured failsafes verified before trial |

Acceptance targets will be agreed with the supervisor before inspecting the held-out test set. Dataset counts, test conditions and observed results will accompany every reported metric.

## 3. Requirements and Risks

### 3.1 Functional requirements

Capture or replay timestamped RGB video; detect and track candidate people; display reviewed/unreviewed alerts; record model/configuration and event IDs; associate only valid time-aligned drone pose; retrieve mission-specific evidence for the LLM; validate report schemas and citations; and support deterministic report fallback. The AI interface has no arming, motor or waypoint-command tools.
### 3.2 Non-functional requirements

Measure end-to-end latency and throughput under simultaneous CV/LLM load. Mark stale video/telemetry and missing evidence. Preserve a reproducible dataset/model/configuration manifest, secure credentials outside files, restrict recordings to authorised use, and retain a human review trail. Flight-control failsafes are configured in the autopilot independently of AI.
### 3.3 Related systems and gaps

General object detectors provide a baseline but need evaluation for aerial small-person imagery. Ground-control tools support vehicle telemetry but do not establish person detection quality. Generic LLM assistants can produce unsupported narrative facts. The proposed integration compares an aerially adapted detector with its baseline and grounded summaries with deterministic templates; a literature review must support these gaps before formal submission.
### 3.4 Risks with mitigation

Small-person misses: use aerial adaptation, resolution/tiling experiments and stratified error analysis. False alerts: compare temporal filtering against detector-only alerts. LLM unsupported claims: scoped retrieval, stable evidence IDs, deterministic numeric checks, human review and fallback. Link loss: local video recording, stale indicators and independent autopilot failsafes. Insufficient thrust/power: verify exact propulsion data, all-up mass, battery reserve and regulator performance before flight. Permissions/budget delay: preserve the AI evaluation through recorded-video datasets and SITL; report any missing flight validation explicitly.

### Risk register
| Risk | Project impact | Mitigation / verification |
|---|---|---|
| Small or occluded people | Missed candidates | Aerial adaptation, resolution experiments and size-stratified recall |
| False detections / duplicate alerts | Operator workload | Compare temporal filtering and deduplicated event metrics |
| Unsupported LLM claims | Misleading search reports | Scoped evidence, checked identifiers/numbers, human review and template fallback |
| Video / telemetry loss | Stale observations | Local recording, explicit age/validity and independent flight failsafes |
| Propulsion / electrical mismatch | Unsafe or unsuccessful integration | Verify thrust/current, actual mass, regulator load and exact component pinouts |
| Permissions / budget delay | Reduced flight evidence | Preserve dataset and SITL evaluation; label unvalidated flight behavior |
| Data leakage or unsuitable licences | Invalid results / distribution limits | Sequence-wise partitions, data manifests and licence review |


## 4. Architecture and Tools

### 4.1 System architecture / high-level design

RGB camera -> Raspberry Pi encoding/recording -> local video link -> ground laptop deep-learning detector -> CV tracker/filter -> structured event store -> retrieval and computed facts -> LLM -> schema/citation/factual checks -> human-reviewed report. Approved procedure notes provide a separate versioned retrieval source. MAVLink supplies time-aligned drone observation telemetry with age and validity.
An independent control path connects pilot RC input and GNSS/compass to the autopilot, then ESCs and motors. Flight commands remain with the pilot and autopilot. If LLM generation fails, detection, event storage and flight control continue.
### 4.2 Tools and technologies with justification

Python and PyTorch: accessible model training and experiment logging. A lightweight YOLO-family model: person-detection baseline, aerial fine-tuning and deployable inference. OpenCV and a checked ByteTrack implementation: video handling and temporal association. SQLite/JSON: inspectable event storage. Streamlit or a comparable local UI: rapid operator dashboard development. A supported local LLM runner and a small pretrained instruction model: evidence-grounded reporting, chosen after laptop memory/latency benchmarks; no LLM training from scratch is required.
ArduPilot SITL and MAVLink: flight simulation and telemetry integration. Raspberry Pi 4 with Camera Module 3: capture, encode and record; core CV/LLM inference occurs on the ground laptop. OpenSCAD: editable mechanical concept. Review exact software/model licences and component manuals before deployment.
### 4.3 Electrical and mechanical concept

Candidate 450 mm diagonal quadcopter, 254 mm propeller envelopes, matched motors/ESCs, 3S 5200 mAh battery, compatible power module/PDB and a dedicated regulated Pi supply. Exact propulsion suitability is unresolved until thrust/current evidence and mass are checked. Conceptual wiring is not a pin-level PCB schematic; STL files are visualisation geometry, not a flight-qualified assembly.
Preliminary hardware budget: USD 555–1,070; approximately USD 638–1,231 with 15% contingency. Excludes laptop purchase, cloud/GPU/API fees, shipping, tax and thermal camera. Obtain local quotes before procurement.

## 5. Plan

### 5.1 FYP-II milestones: 60% at midterm and 100% at final

Weeks 1–2: supervisor-approved scope, literature review, data/licence audit, success criteria and component feasibility (10%).
Weeks 3–4: sequence-wise splits, recorded-video baseline and experiment logging (15%; cumulative 25%).
Weeks 5–6: fine-tuning, detection metrics, tracking/filtering and initial dashboard (15%; cumulative 40%).
Weeks 7–8 / midterm: event store, retrieval-grounded LLM prototype, deterministic report fallback and SITL/telemetry prototype (20%; cumulative 60%). Demonstrate these software components and report unfinished hardware work.
Weeks 9–10: integrated CV/LLM evaluation, timestamp/stale-link tests, compatibility-verified procurement and detailed bench plan (10%; cumulative 70%).
Weeks 11–12: hardware assembly/bench checks where feasible, video-link tests and permitted pilot preparation (10%; cumulative 80%).
Weeks 13–14: locked held-out AI tests, at least 30 LLM test cases and permitted volunteer trials or clearly labelled simulation/recorded-video alternative (10%; cumulative 90%).
Weeks 15–16 / final: analysis, reproducibility package, dissertation, demonstration and defence (10%; cumulative 100%). Percentages are planning weights, not current completion. Confirm semester dates and institutional requirements with the supervisor.
### 5.2 Expected outcome

An evaluated aerial person-detection/tracking pipeline, a human-review dashboard, a grounded LLM reporting assistant, timestamped event evidence, simulation/integration findings and documented wiring/CAD concepts. Report actual precision/recall, AP metrics, false alerts, timing, factuality failures and hardware status rather than assuming targets passed.
### 5.3 Questions for proposal defence

Why use an LLM rather than only a template? How will small-person performance be measured without data leakage? How are unsupported summaries detected? What works if the radio, video link or LLM fails? What has been physically validated, and what remains conceptual?

### Work packages and milestone evidence
| Weeks | Work package | Cumulative plan | Review evidence |
|---|---|---|---|
| 1–2 | Scope, literature, data/licence audit, hardware feasibility | 10% | Approved scope and dataset/component records |
| 3–4 | Recorded-video baseline and experiment logging | 25% | Baseline metrics and sequence-wise split manifest |
| 5–6 | Fine-tuning, tracking and initial dashboard | 40% | CV comparison and working candidate-review interface |
| 7–8 | Event store, grounded LLM, fallback, SITL/telemetry prototype | 60% midterm | Integrated software demonstration and outstanding-work report |
| 9–10 | Integration tests and verified procurement | 70% | Timestamp, stale-link and reporting test evidence |
| 11–12 | Hardware bench integration and video-link checks | 80% | Bench records and flight-trial readiness decision |
| 13–14 | Held-out AI/LLM evaluation and approved trials | 90% | Locked results and clearly labelled validation level |
| 15–16 | Analysis, reproducibility package, dissertation and defence | 100% final | Final report, artefacts and demonstration |

Percentages describe planned work-package weight, not current completion. Calendar dates will follow the academic timetable agreed with Dr. Farukh Khan.

## References

[1] J. Redmon, S. Divvala, R. Girshick and A. Farhadi, “You Only Look Once: Unified, Real-Time Object Detection,” Proceedings of CVPR, 2016. https://arxiv.org/abs/1506.02640

[2] P. Zhu et al., “Vision Meets Drones: A Challenge,” 2018. https://arxiv.org/abs/1804.07437

[3] Y. Zhang et al., “ByteTrack: Multi-Object Tracking by Associating Every Detection Box,” Proceedings of ECCV, 2022. https://arxiv.org/abs/2110.06864

[4] P. Lewis et al., “Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks,” Advances in Neural Information Processing Systems, 2020. https://arxiv.org/abs/2005.11401

Technical documentation: ArduPilot Copter — https://ardupilot.org/copter/ ; MAVLink — https://mavlink.io/en/ ; Ultralytics — https://docs.ultralytics.com/ ; Raspberry Pi — https://www.raspberrypi.com/documentation/ . Exact implementation versions, model licences and purchased-component manuals will be recorded during development.

## Design Appendices

Appendix A — System and AI architecture diagrams: diagrams/.

Appendix B — Power/signal wiring concept and electrical interface notes: circuit_design/.

Appendix C — Editable OpenSCAD design, STL concepts and mechanical views: 3d_design/.

Appendix D — Itemised hardware budget, LLM specification and validation checklist: planning/.

Extended technical methodology and engineering assumptions: technical_design_notes.md. Circuit/CAD documents are engineering concepts requiring component-level and structural validation before construction or flight.
