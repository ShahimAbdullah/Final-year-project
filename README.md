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
Confirm university requirements, timeline and budget; team and supervisor details are filled in. Obtain exact hardware datasheets and local prices. The circuit is conceptual wiring, not a verified pin-level schematic or PCB. CAD is visual/mechanical concept, not a flight-qualified airframe. No AI model has been trained and no aircraft assembled or tested by this package. Numerical acceptance targets and endurance are proposed goals/estimates, not results.
The drone flags possible people; an operator reviews alerts. Drone GPS is an observation location, not a detected person's precise location. Follow local flight approvals and use a qualified pilot for controlled trials.
Deep learning supplies person detection, computer vision supplies tracking/filtering, and a retrieval-grounded LLM supplies evidence-cited summaries. See diagrams/ai_llm_architecture.* for the additional software architecture. LLM training from scratch is outside scope; a pretrained instruction model is selected and evaluated. No flight commands are available to the LLM.

Additional files: design_overview.pdf, 3D concept PNG views, planning/llm_design.md and planning/llm_output_schema.json. The LLM schema is a proposed specification, not application code.

## Team and proposal template
Hafiz Shahim Abdullah — S2024AI013; Dayan Amjad — S2024AI007. Supervisor: Dr. Farukh Khan. Class: BS AI. Semester: 6th.
The updated proposal follows the six-section supplied FYP-I template. FYP1_Proposal_Defence.pptx is the filled six-slide presentation with speaker notes; technical_design_notes.md retains extended design/methodology information. Work division and milestones are proposed.

The professionally formatted proposal includes a cover, abstract, numbered sections, methodology, evaluation/risk/milestone tables, references and illustrated design appendices.
