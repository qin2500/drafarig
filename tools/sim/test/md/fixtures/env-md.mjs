// Import this FIRST in a test file: it switches the sim's AI data layer to full Reg M-D mechanics (SIM_MECH=md) before
// tools/sim/ai/data.mjs is evaluated. node --test runs each file in its own process, so the switch never leaks.
process.env.SIM_MECH = 'md';
