# Electrical interface specification — concept, not fabrication-ready
This package provides a system wiring design, not a PCB netlist or verified connector-pin schematic. Purchase exact components before creating a pin-level schematic.

| Connection | Interface | Required verification |
|---|---|---|
| LiPo → power module → PDB → ESCs | High-current battery positive and negative | 3S input support, full-charge 12.6 V, continuous/burst ratings, connector and wire gauge |
| Power module → autopilot POWER port | Regulated power + ground + current/voltage sense | Compatible module cable, regulator voltage, analogue sense scaling; never raw battery on POWER |
| Autopilot PWM outputs → 4 ESCs | Signal and shared reference ground | Follow selected ArduPilot frame motor numbering; GPIO/UART is not an ESC output |
| ESCs → motors | Three motor phase wires each | Manufacturer wiring; set rotation to correct motor diagram with props removed |
| GPS / compass → autopilot | Compatible GPS UART and compass I2C + regulated supply | Correct pinout, voltage, address and connector; keep away from high-current wiring |
| RC receiver → RC input | Supported RC protocol | Receiver supply, signal level, protocol, failsafe behavior |
| Autopilot → air telemetry radio | UART TX to RX, RX to TX, ground, permitted supply | Exact port pinout, TTL levels, radio current; not RS-232 |
| PDB → dedicated Pi regulator | Raw battery positive/negative | Input range, 5 V regulated output >=5 A candidate, fuse/protection per module specification |
| Pi regulator → Raspberry Pi 4 | Approved 5 V power input | Suitable power cable/USB-C adapter, polarity, measured voltage under load; no direct LiPo connection |
| Raspberry Pi 4 → Camera Module 3 | CSI ribbon | Correct cable orientation and mechanically secured ribbon |
| Ground telemetry radio → laptop | USB serial | Driver/permissions and available MAVLink data |
| Pi → laptop | Local Wi-Fi video | No guaranteed range; log connection quality and stale frames |

Use the manufacturer's power module to power the autopilot independently of the Pi regulator. Establish correct grounds through approved wiring. Do not tie several ESC BEC 5 V outputs together, or backfeed USB and regulator outputs; follow the chosen board's power-path instructions. Do not add a direct Pi-to-autopilot UART in this initial architecture.

Select wire gauges, fuses, connectors and distribution ratings using measured peak/continuous current and cable length/temperature, not motor label current alone. Keep high-current loops short and away from GPS/compass. Isolate vibration mechanically; secure cables clear of propellers.
Document actual motor mapping from the selected autopilot firmware. The CAD rotor indices describe geometry only and are NOT ArduPilot motor numbers.
