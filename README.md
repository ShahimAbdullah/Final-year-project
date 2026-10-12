# FINAL YEAR PROJECT — AI-Assisted Search-and-Rescue Drone
Prepared for an AI final-year project. Undergraduate level, 16-week schedule and modest-cost RGB design are assumptions for supervisor review.

## Files
- proposal.docx: editable proposal with architecture and electrical diagrams.
- proposal.pdf: readable proposal for review/sharing.
- proposal.md: editable plain-text source.
- diagrams/: architecture PNG/SVG and Mermaid source.
- circuit_design/: wiring diagram PNG/SVG and interface specification.
- 3d_design/: editable OpenSCAD, STL concept exports, mechanical notes and views.
- planning/: itemised estimated USD budget and future validation checklist.

## Before approval or construction
Replace student/institution/supervisor placeholders and confirm your university template, timeline and budget. Obtain exact hardware datasheets and local prices. The circuit is conceptual wiring, not a verified pin-level schematic or PCB. CAD is visual/mechanical concept, not a flight-qualified airframe. No AI model has been trained and no aircraft assembled or tested by this package. Numerical acceptance targets and endurance are proposed goals/estimates, not results.
The drone flags possible people; an operator reviews alerts. Drone GPS is an observation location, not a detected person's precise location. Follow local flight approvals and use a qualified pilot for controlled trials.
Deep learning supplies person detection, computer vision supplies tracking/filtering, and a retrieval-grounded LLM supplies evidence-cited summaries. See diagrams/ai_llm_architecture.* for the additional software architecture. LLM training from scratch is outside scope; a pretrained instruction model is selected and evaluated. No flight commands are available to the LLM.

Additional files: design_overview.pdf, 3D concept PNG views, planning/llm_design.md and planning/llm_output_schema.json. The LLM schema is a proposed specification, not application code.
