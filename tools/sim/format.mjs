// The one place the sim's battle format id lives.
// Default = league rules = M-D mechanics, no M-D items (2026-12-02): on Showdown fa76963dc, `regmc` is the champions mod
// with the December balance changes and the M-D item bans. Opt in to full M-D with SIM_FORMAT=gen9championsvgc2026regmd.
export const FORMAT = process.env.SIM_FORMAT || 'gen9championsvgc2026regmc';
