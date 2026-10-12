# AI-Assisted Search-and-Rescue Drone

Deep Learning • Computer Vision • Grounded LLM

Hafiz Shahim Abdullah — S2024AI013
Dayan Amjad — S2024AI007
Supervisor: Dr. Farukh Khan
Programme: Artificial Intelligence
Class / semester: To be confirmed

Institution: To be confirmed

Prepared using the supplied six-slide FYP-I Proposal Defence template. Planning targets and concepts; no trained-model or flight results are claimed.

## Problem and Objectives

Background and domain concepts
Aerial RGB imagery can help search teams review open areas, but people may appear very small or partially occluded. Deep learning supplies a person detector; computer vision tracks detections across frames; an LLM converts structured observations into evidence-cited summaries. The flight controller handles stabilisation independently of these AI components.
Problem statement and justification
Manual video review consumes attention, while generic detectors can miss small people or generate false alerts. Search teams also need concise reports that preserve uncertainty. This project will evaluate an aerially adapted detection and tracking pipeline, with a grounded LLM assistant that cites recorded evidence and leaves final judgement to an operator.
Aim and objectives
Design and evaluate an AI-assisted drone prototype for visible-person search in controlled outdoor scenes. Establish and fine-tune a pretrained aerial person detector; add tracking and temporal filtering; synchronise video events with valid drone observation telemetry; implement an operator dashboard; and evaluate grounded LLM reporting against deterministic templates.
Research questions
How do person pixel size and image resolution affect precision and recall? Does temporal filtering reduce false alerts without excessive recall loss or delay? Can an evidence-grounded LLM produce useful summaries while preserving factual support, citations, counts and timestamps?

## Scope and Modules

In scope
RGB person detection, tracking, candidate alerts, human review, a structured event store, telemetry association, an LLM summary/query interface, flight simulation, and conceptual wiring and mechanical designs. A purchased 450 mm-class frame is preferred for the first hardware prototype. Limited supervised flight trials are conditional on compatible hardware, an approved site and flight permission.
Out of scope and limitations
No face recognition, diagnosis of injury, autonomous rescue decisions, delivery or swarm functions. Thermal sensing and precise target geolocation are optional future work. RGB cannot reliably observe people behind solid obstacles or dense canopy. Drone GPS is the camera observation location, not the detected person's coordinate. Wi-Fi range, small-object performance and flight endurance must be measured.
Provisional success criteria
Person-class recall >=0.80 and precision >=0.75 on a pre-agreed visible-person subset, while reporting full held-out performance and AP50/AP50-95. Candidate false alerts <=1/minute on negative clips. Processing >=5 analysed frames/second and p95 capture-to-alert latency <=2 seconds on selected hardware; label decode-to-alert separately when capture time is unavailable.
For at least 30 fixed LLM cases: all event/source citations and numerical facts correct, no unsupported safety-critical claims, and p95 report latency <=15 seconds. These are proposed targets, not measured results. Report failures and sample counts.
Modules and proposed work division
Hafiz Shahim Abdullah (S2024AI013): aerial dataset audit and sequence-wise split, deep-learning baseline/fine-tuning, tracking/filtering, detection metrics and visual dashboard.
Dayan Amjad (S2024AI007): grounded LLM retrieval/reporting, event storage and schema checks, telemetry/simulation integration and wiring/mechanical documentation.
Shared: requirements, hardware compatibility review, approved experiments, system integration, dissertation and defence. Confirm this proposed division with both team members and the supervisor.

## Requirements and Risks

Functional requirements
Capture or replay timestamped RGB video; detect and track candidate people; display reviewed/unreviewed alerts; record model/configuration and event IDs; associate only valid time-aligned drone pose; retrieve mission-specific evidence for the LLM; validate report schemas and citations; and support deterministic report fallback. The AI interface has no arming, motor or waypoint-command tools.
Non-functional requirements
Measure end-to-end latency and throughput under simultaneous CV/LLM load. Mark stale video/telemetry and missing evidence. Preserve a reproducible dataset/model/configuration manifest, secure credentials outside files, restrict recordings to authorised use, and retain a human review trail. Flight-control failsafes are configured in the autopilot independently of AI.
Related systems and gaps
General object detectors provide a baseline but need evaluation for aerial small-person imagery. Ground-control tools support vehicle telemetry but do not establish person detection quality. Generic LLM assistants can produce unsupported narrative facts. The proposed integration compares an aerially adapted detector with its baseline and grounded summaries with deterministic templates; a literature review must support these gaps before formal submission.
Risks with mitigation
Small-person misses: use aerial adaptation, resolution/tiling experiments and stratified error analysis. False alerts: compare temporal filtering against detector-only alerts. LLM unsupported claims: scoped retrieval, stable evidence IDs, deterministic numeric checks, human review and fallback. Link loss: local video recording, stale indicators and independent autopilot failsafes. Insufficient thrust/power: verify exact propulsion data, all-up mass, battery reserve and regulator performance before flight. Permissions/budget delay: preserve the AI evaluation through recorded-video datasets and SITL; report any missing flight validation explicitly.

## Architecture and Tools

System architecture / high-level design
RGB camera -> Raspberry Pi encoding/recording -> local video link -> ground laptop deep-learning detector -> CV tracker/filter -> structured event store -> retrieval and computed facts -> LLM -> schema/citation/factual checks -> human-reviewed report. Approved procedure notes provide a separate versioned retrieval source. MAVLink supplies time-aligned drone observation telemetry with age and validity.
An independent control path connects pilot RC input and GNSS/compass to the autopilot, then ESCs and motors. Flight commands remain with the pilot and autopilot. If LLM generation fails, detection, event storage and flight control continue.
Tools and technologies with justification
Python and PyTorch: accessible model training and experiment logging. A lightweight YOLO-family model: person-detection baseline, aerial fine-tuning and deployable inference. OpenCV and a checked ByteTrack implementation: video handling and temporal association. SQLite/JSON: inspectable event storage. Streamlit or a comparable local UI: rapid operator dashboard development. A supported local LLM runner and a small pretrained instruction model: evidence-grounded reporting, chosen after laptop memory/latency benchmarks; no LLM training from scratch is required.
ArduPilot SITL and MAVLink: flight simulation and telemetry integration. Raspberry Pi 4 with Camera Module 3: capture, encode and record; core CV/LLM inference occurs on the ground laptop. OpenSCAD: editable mechanical concept. Review exact software/model licences and component manuals before deployment.
Electrical and mechanical concept
Candidate 450 mm diagonal quadcopter, 254 mm propeller envelopes, matched motors/ESCs, 3S 5200 mAh battery, compatible power module/PDB and a dedicated regulated Pi supply. Exact propulsion suitability is unresolved until thrust/current evidence and mass are checked. Conceptual wiring is not a pin-level PCB schematic; STL files are visualisation geometry, not a flight-qualified assembly.
Preliminary hardware budget: USD 555–1,070; approximately USD 638–1,231 with 15% contingency. Excludes laptop purchase, cloud/GPU/API fees, shipping, tax and thermal camera. Obtain local quotes before procurement.

## Plan

FYP-II milestones: 60% at midterm and 100% at final
Weeks 1–2: supervisor-approved scope, literature review, data/licence audit, success criteria and component feasibility (10%).
Weeks 3–4: sequence-wise splits, recorded-video baseline and experiment logging (15%; cumulative 25%).
Weeks 5–6: fine-tuning, detection metrics, tracking/filtering and initial dashboard (15%; cumulative 40%).
Weeks 7–8 / midterm: event store, retrieval-grounded LLM prototype, deterministic report fallback and SITL/telemetry prototype (20%; cumulative 60%). Demonstrate these software components and report unfinished hardware work.
Weeks 9–10: integrated CV/LLM evaluation, timestamp/stale-link tests, compatibility-verified procurement and detailed bench plan (10%; cumulative 70%).
Weeks 11–12: hardware assembly/bench checks where feasible, video-link tests and permitted pilot preparation (10%; cumulative 80%).
Weeks 13–14: locked held-out AI tests, at least 30 LLM test cases and permitted volunteer trials or clearly labelled simulation/recorded-video alternative (10%; cumulative 90%).
Weeks 15–16 / final: analysis, reproducibility package, dissertation, demonstration and defence (10%; cumulative 100%). Percentages are planning weights, not current completion. Confirm semester dates and institutional requirements with the supervisor.
Expected outcome
An evaluated aerial person-detection/tracking pipeline, a human-review dashboard, a grounded LLM reporting assistant, timestamped event evidence, simulation/integration findings and documented wiring/CAD concepts. Report actual precision/recall, AP metrics, false alerts, timing, factuality failures and hardware status rather than assuming targets passed.
Questions for proposal defence
Why use an LLM rather than only a template? How will small-person performance be measured without data leakage? How are unsupported summaries detected? What works if the radio, video link or LLM fails? What has been physically validated, and what remains conceptual?

## Supporting design documents and references

See technical_design_notes.md for the extended methodology, estimates and official reference URLs; planning/ for budget and evaluation specifications; diagrams/, circuit_design/ and 3d_design/ for the designs. Add verified peer-reviewed citations in the university format before submission.
