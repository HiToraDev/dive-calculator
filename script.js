:root {
  --accent: #2563eb;
  --accent-hover: #1d4ed8;
  --accent-soft: rgba(37, 99, 235, 0.1);
  --bg-calc: #eef3f7;
  --bg-checklist: #faf9f5;
  --bg-top: #2c5e8a;
  --bg-top-grad: linear-gradient(135deg, #245078 0%, #3f7cac 100%);
  --border: rgba(20, 38, 54, 0.12);
  --border-strong: rgba(20, 38, 54, 0.24);
  --ink: #142636;
  --ink-muted: #52677a;
  --radius-lg: 16px;
  --radius-md: 12px;
  --radius-sm: 8px;
  --shadow-md: 0 6px 20px rgba(20, 38, 54, 0.08);
  --shadow-sm: 0 1px 3px rgba(20, 38, 54, 0.06);
  --surface: #ffffff;
  --surface-subtle: #f4f7fa;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
@keyframes textclip {
  to {
    background-position: 200% center;
  }
}
body {
  background-color: var(--bg-checklist);
  color: var(--ink);
  font-family: "Inter", "Plus Jakarta Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.55;
  margin: 0;
  overflow-x: hidden;
  padding: 0;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
.bottom-col {
  display: grid;
  place-items: center;
  width: 50%;
}
.bottom-copy {
  float: left;
  font-family: "Raleway", Helvetica, sans-serif;
  font-size: 1rem;
  font-weight: 200;
  margin: 0;
}
.bottom-label {
  color: #ffffff;
}
.bottom-logo {
  height: 60px;
  width: 60px;
}
.bottom-title {
  color: #ffffff;
  float: left;
  font-family: "Raleway", Helvetica, sans-serif;
  font-size: 1.5rem;
  font-weight: 200;
  margin: 0;
}
.bottomdiv {
  background-color: #000000;
  color: #ffffff;
  display: flex;
  font-family: "Raleway", Helvetica, sans-serif;
  height: 200px;
}
.calculator {
  background-color: var(--bg-calc);
  border-bottom: 1px solid var(--border);
  color: var(--ink);
  padding: 2.25rem 0 2.5rem;
  width: 100%;
}
.calculator section + section {
  margin-top: 1.5rem;
}
.category-dive-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 0.7rem;
  max-height: 320px;
  overflow-y: auto;
  padding-right: 0.25rem;
}
.category-dropdown {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  padding: 0.7rem 0.85rem;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.category-dropdown:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-md);
}
.category-dropdown[open] {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
}
.category-dropdown summary {
  color: var(--ink);
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
}
.category-dropdown-row {
  align-items: start;
  display: grid;
  gap: 0.9rem;
  grid-template-columns: repeat(4, minmax(180px, 1fr));
  text-align: left;
}
.checklist {
  background-color: var(--bg-checklist);
  color: var(--ink);
  padding: 2.5rem 0 4rem;
  width: 100%;
}
.checklist-boards-stack {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 1.25rem;
}
.checklist-dive {
  border-bottom: 1px solid var(--border);
  font-size: 0.88rem;
  padding-bottom: 0.55rem;
}
.checklist-dive:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.checklist-positions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.75rem;
  margin-top: 0.3rem;
}
.checklist-positions input {
  accent-color: var(--accent);
  cursor: pointer;
  height: 16px;
  width: 16px;
}
.checklist-positions label {
  align-items: center;
  color: var(--ink-muted);
  cursor: pointer;
  display: inline-flex;
  gap: 0.3rem;
  min-height: 28px;
}
.control-group {
  align-items: center;
  backdrop-filter: blur(6px);
  background: rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  display: inline-flex;
  font-size: 0.9rem;
  font-weight: 500;
  gap: 0.5rem;
  height: 44px;
  padding: 0 0.55rem 0 0.85rem;
}
.dive-dd {
  color: var(--ink-muted);
  font-size: 0.82rem;
  font-weight: 600;
  min-height: 1.2em;
}
.dive-input {
  background-color: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  color: var(--ink);
  font-size: 1.05rem;
  font-weight: 700;
  height: 72px;
  letter-spacing: 0.03em;
  text-align: center;
  text-transform: uppercase;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease;
  width: 72px;
}
.dive-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.dive-input:hover {
  border-color: rgba(20, 38, 54, 0.4);
}
.dive-inputs-wrap {
  align-items: flex-start;
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  justify-content: center;
  margin: 1rem auto 0.5rem;
}
.dive-inputs-wrap #dive-inputs {
  margin: 0;
  order: 2;
}
.dive-actions-mobile {
  display: contents;
}
#clear-dives-btn {
  order: 1;
}
#total-dd-side {
  order: 3;
}
.dive-row {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.dive-row.is-voluntary .dive-input {
  background-color: #eff6ff;
  border-color: var(--accent);
}
h1 {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 0 0 1.25rem;
}
h2 {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.85rem;
}
h3 {
  color: var(--ink);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 0.75rem;
}
.height-checklist-block h3 {
  border-bottom: 1px solid var(--border-strong);
  padding-bottom: 0.45rem;
  text-align: left;
}
.hitoragrad {
  animation: textclip 2s linear infinite;
  background: -webkit-linear-gradient(120deg, rgba(240, 20, 108, 1) 0%, rgba(255, 0, 0, 1) 16%, rgba(255, 122, 0, 1) 39%, rgba(255, 102, 0, 1) 50%, rgba(255, 122, 0, 1) 61%, rgba(255, 0, 0, 1) 84%, rgba(240, 20, 108, 1) 100%);
  background-clip: text;
  background-size: 200% auto;
  display: inline-block;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.page-main {
  width: 100%;
}
section {
  margin: 0;
}
.section-inner {
  margin: 0 auto;
  max-width: 1120px;
  padding: 0 1.5rem;
}
select,
button {
  background-color: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
  color: var(--ink);
  cursor: pointer;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.45rem 0.85rem;
  touch-action: manipulation;
  transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.1s ease;
}
select:focus-visible,
button:focus-visible,
.dive-input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
select:hover,
button:hover {
  border-color: var(--accent);
  box-shadow: 0 3px 10px rgba(20, 38, 54, 0.1);
}
button:active {
  transform: translateY(1px);
}
.top {
  background: var(--bg-top-grad);
  box-shadow: var(--shadow-md);
  color: #ffffff;
  padding: 2.25rem 0 2rem;
  position: relative;
  width: 100%;
  z-index: 2;
}
.top select {
  border-color: transparent;
  border-radius: 999px;
}
#best-list-preview {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  color: var(--ink);
  margin: 0.5rem auto 0;
  max-width: 780px;
  padding: 1.15rem 1.4rem;
}
#best-list-preview p {
  margin: 0.35rem 0;
}
#category-rule-status {
  margin: 0.5rem auto 0;
  max-width: 780px;
}
#category-rule-status p {
  color: var(--ink-muted);
  font-size: 0.9rem;
  margin: 0.4rem 0 0;
}
#clear-dives-btn {
  align-items: center;
  background-color: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  color: var(--ink-muted);
  display: inline-flex;
  font-size: 0.9rem;
  font-weight: 600;
  height: 72px;
  justify-content: center;
  padding: 0;
  width: 72px;
}
#clear-dives-btn:hover {
  background-color: var(--surface-subtle);
  border-color: var(--accent);
  color: var(--ink);
}
#controls {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.1rem;
  justify-content: center;
}
#dive-inputs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin: 1rem auto;
}
#fill-best-list-btn {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #ffffff;
  margin-top: 0.75rem;
}
#fill-best-list-btn:hover {
  background-color: var(--accent-hover);
  border-color: var(--accent-hover);
}
#hands-first-toggle-btn,
#voluntary-toggle-btn {
  align-items: center;
  backdrop-filter: blur(6px);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid transparent;
  border-radius: 999px;
  color: #ffffff;
  display: inline-flex;
  font-size: 0.9rem;
  font-weight: 500;
  height: 44px;
  justify-content: center;
  padding: 0 1.05rem;
}
#hands-first-toggle-btn:hover,
#voluntary-toggle-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.35);
}
#hands-first-toggle-btn[aria-pressed="true"],
#voluntary-toggle-btn[aria-pressed="true"] {
  background-color: #1c364a;
  border-color: #1c364a;
  color: #ffffff;
}
#total-dd {
  color: var(--accent);
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.2;
}
#total-dd-label {
  color: var(--ink-muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.1;
  text-transform: uppercase;
}
#total-dd-side {
  align-items: center;
  background-color: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  display: inline-flex;
  flex-direction: column;
  height: 72px;
  justify-content: center;
  min-width: 96px;
  padding: 0 0.95rem;
}
#voluntary-dd-note {
  color: var(--ink-muted);
  font-size: 0.9rem;
  margin: 0.65rem auto 0;
  max-width: 780px;
  text-align: center;
}
#voluntary-dd-note:empty {
  display: none;
}
@media (max-width: 820px) {
  .category-dropdown-row {
    grid-template-columns: repeat(2, minmax(150px, 1fr));
  }
}
@media only screen and (max-width: 640px) {
  .bottom-col {
    width: auto;
  }
  .bottomdiv {
    display: grid;
    gap: 0.75rem;
    place-items: center;
  }
}
@media (max-width: 600px) {
  .calculator,
  .checklist,
  .top {
    padding-left: 0;
    padding-right: 0;
  }
  .section-inner {
    padding: 0 0.85rem;
  }
  .top {
    padding-bottom: 1.5rem;
    padding-top: 1.65rem;
  }
  .calculator {
    padding-bottom: 1.85rem;
    padding-top: 1.65rem;
  }
  .checklist {
    padding-bottom: 2.75rem;
    padding-top: 1.85rem;
  }
  #controls {
    gap: 0.55rem 0.65rem;
  }
  .control-group {
    font-size: 0.85rem;
    gap: 0.35rem;
    height: 40px;
    padding: 0 0.45rem 0 0.7rem;
  }
  #hands-first-toggle-btn,
  #voluntary-toggle-btn {
    font-size: 0.85rem;
    height: 40px;
    padding: 0 0.85rem;
  }
  select,
  button {
    font-size: 0.85rem;
    padding: 0.35rem 0.65rem;
  }
  .dive-inputs-wrap {
    align-items: center;
    flex-direction: column;
    gap: 0.75rem;
    margin: 0.75rem auto 0.45rem;
  }
  .dive-actions-mobile {
    align-items: center;
    display: flex;
    gap: 0.75rem;
    justify-content: center;
    order: 2;
    width: 100%;
  }
  .dive-inputs-wrap #dive-inputs {
    order: 1;
  }
  #dive-inputs {
    flex-wrap: nowrap;
    gap: 0.45rem;
    justify-content: flex-start;
    margin: 0;
    max-width: 100%;
    overflow-x: auto;
    padding: 0.15rem 0.25rem 0.35rem;
    -webkit-overflow-scrolling: touch;
  }
  .dive-row {
    flex: 0 0 auto;
    gap: 0.25rem;
  }
  .dive-input {
    font-size: 0.92rem;
    height: 54px;
    width: 54px;
  }
  .dive-dd {
    font-size: 0.75rem;
  }
  #clear-dives-btn {
    font-size: 0.82rem;
    height: 52px;
    order: 0;
    padding: 0 0.95rem;
    width: auto;
  }
  #total-dd-side {
    height: 52px;
    min-width: 120px;
    order: 0;
    padding: 0 1.1rem;
  }
  #total-dd {
    font-size: 1.25rem;
  }
  #best-list-preview {
    border-radius: var(--radius-md);
    padding: 0.95rem 1rem;
  }
}
@media (max-width: 480px) {
  .category-dropdown-row {
    grid-template-columns: 1fr;
  }
  .category-dive-list {
    max-height: 260px;
  }
}const STORAGE_KEY = "diveCalculatorCheckedDivesV2";
const SETTINGS_STORAGE_KEY = "diveCalculatorSettingsV1";
const ALL_GROUPS = ["Forward", "Back", "Inward", "Twisting", "Reverse"];
const CATEGORY_GROUPS = ["Forward", "Back", "Reverse", "Inward"];
const state = {
  dives: [],
  byCode: new Map(),
  checkedKeys: new Set(),
  voluntaryEnabled: false,
  designatedGroup: "Forward",
  handsFirstOnly: false,
};
const els = {
  diveCount: document.getElementById("dive-count"),
  boardHeight: document.getElementById("board-height"),
  voluntaryBtn: document.getElementById("voluntary-toggle-btn"),
  designatedGroupWrap: document.getElementById("designated-group-wrap"),
  designatedGroupSelect: document.getElementById("designated-group"),
  handsFirstBtn: document.getElementById("hands-first-toggle-btn"),
  diveInputs: document.getElementById("dive-inputs"),
  clearDivesBtn: document.getElementById("clear-dives-btn"),
  ruleStatus: document.getElementById("category-rule-status"),
  totalDd: document.getElementById("total-dd"),
  voluntaryNote: document.getElementById("voluntary-dd-note"),
  bestListPreview: document.getElementById("best-list-preview"),
  diveChecklist: document.getElementById("dive-checklist"),
};
function makeDiveKey(code, pos, height) {
  const cleanCode = code.trim().toUpperCase();
  const cleanPos = pos.trim().toUpperCase();
  return height ? `${height}:${cleanCode}${cleanPos}` : `${cleanCode}${cleanPos}`;
}
function parseDiveCode(rawValue) {
  const cleaned = rawValue.trim().toUpperCase().replace(/\s+/g, "");
  const match = cleaned.match(/^(\d{3,4})([ABCD])$/);
  if (!match) return null;
  return { code: match[1], pos: match[2], key: `${match[1]}${match[2]}` };
}
function getCategoryForDive(dive) {
  const code = String(dive.code || "");
  if (dive.group === "Twisting" || code.startsWith("5")) {
    if (code.startsWith("51")) return "Forward";
    if (code.startsWith("52")) return "Back";
    if (code.startsWith("53")) return "Reverse";
    if (code.startsWith("54")) return "Inward";
  }
  return dive.group;
}
function isHandsFirst(code) {
  const digits = String(code || "").replace(/\D/g, "");
  if (digits.length === 3) {
    return Number(digits[2]) % 2 === 1;
  }
  if (digits.length >= 4) {
    return Number(digits[digits.length - 2]) % 2 === 1;
  }
  return false;
}
function countHandsFirst(items) {
  return items.reduce((count, item) => count + (isHandsFirst(item.code) ? 1 : 0), 0);
}
function compareDivesByDdAndEntry(a, b) {
  if (Math.abs(b.dd - a.dd) > 1e-9) {
    return b.dd - a.dd;
  }
  const aHands = isHandsFirst(a.code) ? 1 : 0;
  const bHands = isHandsFirst(b.code) ? 1 : 0;
  if (bHands !== aHands) {
    return bHands - aHands;
  }
  return a.label.localeCompare(b.label);
}
function isBetterSelection(candidateItems, candidateScore, currentBestItems, currentBestScore) {
  if (!currentBestItems) return true;
  if (candidateScore > currentBestScore + 1e-9) return true;
  if (Math.abs(candidateScore - currentBestScore) <= 1e-9) {
    return countHandsFirst(candidateItems) > countHandsFirst(currentBestItems);
  }
  return false;
}
function getDiveInfo(code, pos, height) {
  const dive = state.byCode.get(code);
  if (!dive) return null;
  const val = dive.dd?.[height]?.[pos];
  if (typeof val !== "number") return null;
  const label = `${dive.code}${pos}`;
  return {
    key: makeDiveKey(dive.code, pos, height),
    label,
    code: dive.code,
    pos,
    name: dive.name,
    group: dive.group,
    dd: val,
  };
}
function getVoluntaryConfig(count) {
  if (count === 6) {
    return {
      voluntaryCount: 1,
      optionalCount: 5,
      perDiveCap: 1.8,
      groupTotalCap: null,
    };
  }
  if (count === 10) {
    return {
      voluntaryCount: 5,
      optionalCount: 5,
      perDiveCap: null,
      groupTotalCap: 9.5,
    };
  }
  if (count === 11) {
    return {
      voluntaryCount: 5,
      optionalCount: 6,
      perDiveCap: null,
      groupTotalCap: 9.0,
    };
  }
  return {
    voluntaryCount: 0,
    optionalCount: count,
    perDiveCap: null,
    groupTotalCap: null,
  };
}
function calculateListTotal(rawDds, count, voluntaryEnabled) {
  const numericDds = rawDds.map((d) => (typeof d === "number" ? d : 0));
  if (!voluntaryEnabled) {
    const total = numericDds.reduce((sum, d) => sum + d, 0);
    return {
      total,
      voluntarySubtotal: 0,
      optionalSubtotal: total,
      voluntaryRawSubtotal: 0,
      voluntaryCapped: false,
      voluntaryCount: 0,
    };
  }
  const { voluntaryCount, perDiveCap, groupTotalCap } = getVoluntaryConfig(count);
  const voluntarySlice = numericDds.slice(0, voluntaryCount);
  const optionalSlice = numericDds.slice(voluntaryCount);
  const voluntaryRawSubtotal = voluntarySlice.reduce((sum, d) => sum + d, 0);
  let cappedVoluntaryDds = [...voluntarySlice];
  let voluntaryCapped = false;
  if (typeof perDiveCap === "number") {
    cappedVoluntaryDds = voluntarySlice.map((d) => {
      if (d > perDiveCap) {
        voluntaryCapped = true;
        return perDiveCap;
      }
      return d;
    });
  }
  let voluntarySubtotal = cappedVoluntaryDds.reduce((sum, d) => sum + d, 0);
  if (typeof groupTotalCap === "number" && voluntarySubtotal > groupTotalCap) {
    voluntaryCapped = true;
    voluntarySubtotal = groupTotalCap;
  }
  const optionalSubtotal = optionalSlice.reduce((sum, d) => sum + d, 0);
  const total = voluntarySubtotal + optionalSubtotal;
  return {
    total,
    voluntarySubtotal,
    optionalSubtotal,
    voluntaryRawSubtotal,
    voluntaryCapped,
    voluntaryCount,
  };
}
function hasAllFiveGroups(items) {
  const groups = new Set(items.map((d) => d.group).filter(Boolean));
  return ALL_GROUPS.every((g) => groups.has(g));
}
function countDistinctGroups(items) {
  return new Set(items.map((d) => d.group).filter(Boolean)).size;
}
function validateCategoryRules(slots, count, voluntaryEnabled, designatedGroup, hasDuplicateCodes = false) {
  const issues = [];
  if (hasDuplicateCodes) {
    issues.push("Duplicate dive numbers are not allowed (for example, 203B and 203C cannot both be used).");
  }
  if (!voluntaryEnabled) {
    return { valid: issues.length === 0, issues };
  }
  const { voluntaryCount } = getVoluntaryConfig(count);
  const volSlots = slots.slice(0, voluntaryCount);
  const optSlots = slots.slice(voluntaryCount);
  if (count === 6) {
    const d1 = volSlots[0];
    if (d1 && d1.group !== designatedGroup) {
      issues.push(
        `Dive 1 (voluntary) must be in ${designatedGroup} group (currently ${d1.group}).`
      );
    }
    const presentOptionals = optSlots.filter(Boolean);
    if (presentOptionals.length > 0 && countDistinctGroups(presentOptionals) < 4) {
      issues.push(
        `Optionals (Dives 2–6) must cover at least 4 of the 5 groups (currently ${countDistinctGroups(presentOptionals)}).`
      );
    }
  } else if (count === 10 || count === 11) {
    const presentVols = volSlots.filter(Boolean);
    if (presentVols.length > 0 && !hasAllFiveGroups(presentVols)) {
      const missing = ALL_GROUPS.filter(
        (g) => !presentVols.some((d) => d.group === g)
      );
      issues.push(
        `Voluntaries (Dives 1–5) must include 1 from each of the 5 groups (missing: ${missing.join(", ")}).`
      );
    }
    const presentOpts = optSlots.filter(Boolean);
    if (presentOpts.length > 0 && !hasAllFiveGroups(presentOpts)) {
      const missing = ALL_GROUPS.filter(
        (g) => !presentOpts.some((d) => d.group === g)
      );
      issues.push(
        `Optionals (${count === 10 ? "Dives 6–10" : "Dives 6–11"}) must cover all 5 groups (missing: ${missing.join(", ")}).`
      );
    }
  }
  return { valid: issues.length === 0, issues };
}
function getVoluntaryTooltipText(count, voluntaryEnabled) {
  if (!voluntaryEnabled) {
    return "Rules: No duplicate dive numbers allowed.";
  }
  return `Rules: No duplicate dive numbers; category rules active for ${count}-dive voluntary format.`;
}
function loadCheckedKeys() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      state.checkedKeys = new Set(saved);
    }
  } catch {
    state.checkedKeys = new Set();
  }
}
function saveCheckedKeys() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.checkedKeys]));
  } catch {}
}
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return;
    if (typeof saved.voluntaryEnabled === "boolean") {
      state.voluntaryEnabled = saved.voluntaryEnabled;
    }
    if (typeof saved.designatedGroup === "string" && ALL_GROUPS.includes(saved.designatedGroup)) {
      state.designatedGroup = saved.designatedGroup;
      els.designatedGroupSelect.value = saved.designatedGroup;
    }
    if (typeof saved.handsFirstOnly === "boolean") {
      state.handsFirstOnly = saved.handsFirstOnly;
    }
    if (saved.diveCount && ["6", "10", "11"].includes(String(saved.diveCount))) {
      els.diveCount.value = String(saved.diveCount);
    }
    if (saved.boardHeight && ["1m", "3m"].includes(String(saved.boardHeight))) {
      els.boardHeight.value = String(saved.boardHeight);
    }
  } catch {}
}
function saveSettings() {
  try {
    localStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({
        voluntaryEnabled: state.voluntaryEnabled,
        designatedGroup: state.designatedGroup,
        handsFirstOnly: state.handsFirstOnly,
        diveCount: els.diveCount.value,
        boardHeight: els.boardHeight.value,
      })
    );
  } catch {}
}
function updateToggleButtonsUi() {
  const count = Number(els.diveCount.value);
  els.voluntaryBtn.setAttribute("aria-pressed", String(state.voluntaryEnabled));
  els.voluntaryBtn.textContent = "Voluntary Dives";
  els.voluntaryBtn.title = getVoluntaryTooltipText(count, state.voluntaryEnabled);
  const showGroupChooser = state.voluntaryEnabled && count === 6;
  els.designatedGroupWrap.hidden = !showGroupChooser;
  els.designatedGroupSelect.value = state.designatedGroup;
  els.handsFirstBtn.setAttribute("aria-pressed", String(state.handsFirstOnly));
  els.handsFirstBtn.textContent = "Hands-First Only";
}
function renderInputRows(count) {
  const previousValues = [...els.diveInputs.querySelectorAll(".dive-input")].map(
    (input) => input.value
  );
  const { voluntaryCount } = getVoluntaryConfig(count);
  els.diveInputs.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const isVoluntary = state.voluntaryEnabled && i < voluntaryCount;
    const row = document.createElement("div");
    row.className = "dive-row";
    if (isVoluntary) {
      row.classList.add("is-voluntary");
    }
    const input = document.createElement("input");
    input.type = "text";
    input.id = `dive-${i + 1}`;
    input.className = "dive-input";
    input.setAttribute("aria-label", `Dive ${i + 1}`);
    input.maxLength = 6;
    input.value = previousValues[i] || "";
    const ddSpan = document.createElement("span");
    ddSpan.className = "dive-dd";
    ddSpan.id = `dd-${i + 1}`;
    ddSpan.textContent = "--";
    row.append(input, ddSpan);
    els.diveInputs.appendChild(row);
  }
  recalculateTotalDd();
}
function recalculateTotalDd() {
  const count = Number(els.diveCount.value);
  const height = els.boardHeight.value;
  const inputs = [...els.diveInputs.querySelectorAll(".dive-input")];
  const { voluntaryCount, perDiveCap } = getVoluntaryConfig(count);
  const rawDds = [];
  const parsedSlots = [];
  const seenCodes = new Set();
  let hasDuplicateCodes = false;
  inputs.forEach((input, idx) => {
    const ddSpan = document.getElementById(`dd-${idx + 1}`);
    const parsed = parseDiveCode(input.value);
    const isVoluntarySlot = state.voluntaryEnabled && idx < voluntaryCount;
    if (!input.value.trim()) {
      ddSpan.textContent = "--";
      input.dataset.status = "empty";
      rawDds.push(0);
      parsedSlots.push(null);
      return;
    }
    if (!parsed) {
      ddSpan.textContent = "Invalid";
      input.dataset.status = "invalid";
      rawDds.push(0);
      parsedSlots.push(null);
      return;
    }
    if (seenCodes.has(parsed.code)) {
      hasDuplicateCodes = true;
      ddSpan.textContent = "Dup";
      input.dataset.status = "duplicate";
      rawDds.push(0);
      parsedSlots.push(null);
      return;
    }
    const info = getDiveInfo(parsed.code, parsed.pos, height);
    if (!info) {
      ddSpan.textContent = "N/A";
      input.dataset.status = "unavailable";
      rawDds.push(0);
      parsedSlots.push(null);
      return;
    }
    seenCodes.add(parsed.code);
    parsedSlots.push(info);
    rawDds.push(info.dd);
    if (isVoluntarySlot && typeof perDiveCap === "number" && info.dd > perDiveCap) {
      ddSpan.textContent = `${perDiveCap.toFixed(1)} (${info.dd.toFixed(1)})`;
    } else {
      ddSpan.textContent = info.dd.toFixed(1);
    }
    input.dataset.status = "valid";
  });
  const summary = calculateListTotal(rawDds, count, state.voluntaryEnabled);
  els.totalDd.textContent = summary.total.toFixed(1);
  if (els.ruleStatus) {
    const check = validateCategoryRules(
      parsedSlots,
      count,
      state.voluntaryEnabled,
      state.designatedGroup,
      hasDuplicateCodes
    );
    if (check.issues.length === 0) {
      els.ruleStatus.innerHTML = "";
    } else {
      els.ruleStatus.innerHTML = `<p><small><strong>Rule check:</strong> ${check.issues.join(" ")}</small></p>`;
    }
  }
  if (!state.voluntaryEnabled) {
    els.voluntaryNote.textContent = "";
  } else if (count === 6) {
    els.voluntaryNote.textContent = `Voluntary DD: ${summary.voluntarySubtotal.toFixed(1)} (capped at 1.8); Optional DD: ${summary.optionalSubtotal.toFixed(1)}`;
  } else if (count === 10) {
    els.voluntaryNote.textContent = `Voluntary DD: ${summary.voluntarySubtotal.toFixed(1)} (capped at 9.5); Optional DD: ${summary.optionalSubtotal.toFixed(1)}`;
  } else if (count === 11) {
    els.voluntaryNote.textContent = `Voluntary DD: ${summary.voluntarySubtotal.toFixed(1)} (capped at 9.0); Optional DD: ${summary.optionalSubtotal.toFixed(1)}`;
  }
}
function getCheckedDivesForHeight(height) {
  const options = [];
  for (const dive of state.dives) {
    if (state.handsFirstOnly && !isHandsFirst(dive.code)) continue;
    const heightMap = dive.dd?.[height] || {};
    for (const pos of ["A", "B", "C", "D"]) {
      const key = makeDiveKey(dive.code, pos, height);
      const dd = heightMap[pos];
      if (state.checkedKeys.has(key) && typeof dd === "number") {
        options.push({
          key,
          label: `${dive.code}${pos}`,
          code: dive.code,
          pos,
          name: dive.name,
          group: dive.group,
          dd,
        });
      }
    }
  }
  const bestByCode = new Map();
  for (const opt of options.sort(compareDivesByDdAndEntry)) {
    if (!bestByCode.has(opt.code)) {
      bestByCode.set(opt.code, opt);
    }
  }
  return [...bestByCode.values()].sort(compareDivesByDdAndEntry);
}
function scoreArrangement(ordered, count, voluntaryEnabled) {
  const calc = calculateListTotal(
    ordered.map((d) => d.dd),
    count,
    voluntaryEnabled
  );
  return {
    list: ordered,
    total: Number(calc.total.toFixed(6)),
    voluntarySubtotal: calc.voluntarySubtotal,
    optionalSubtotal: calc.optionalSubtotal,
    voluntaryCapped: calc.voluntaryCapped,
    meetsRules: true,
    missingNote: "",
  };
}
function pickBestWithGroupCount(pool, neededCount, minDistinctGroups, forbiddenCodes = new Set()) {
  const available = pool.filter((d) => !forbiddenCodes.has(d.code));
  if (available.length < neededCount) return null;
  const byGroup = new Map();
  for (const g of ALL_GROUPS) byGroup.set(g, []);
  for (const item of available) {
    if (byGroup.has(item.group)) {
      byGroup.get(item.group).push(item);
    }
  }
  const candidateMap = new Map();
  available.slice(0, 14).forEach((d) => candidateMap.set(d.code, d));
  for (const g of ALL_GROUPS) {
    (byGroup.get(g) || []).slice(0, 4).forEach((d) => candidateMap.set(d.code, d));
  }
  const candidates = [...candidateMap.values()].sort(compareDivesByDdAndEntry);
  let best = null;
  const current = [];
  function dfs(idx, sum) {
    if (current.length === neededCount) {
      if (countDistinctGroups(current) >= minDistinctGroups) {
        if (!best || isBetterSelection(current, sum, best.items, best.sum)) {
          best = { items: [...current], sum };
        }
      }
      return;
    }
    const remNeeded = neededCount - current.length;
    if (idx >= candidates.length || candidates.length - idx < remNeeded) return;
    let maxPossible = sum;
    for (let k = 0; k < remNeeded; k++) {
      maxPossible += candidates[idx + k].dd;
    }
    if (best && maxPossible < best.sum - 1e-9) return;
    current.push(candidates[idx]);
    dfs(idx + 1, sum + candidates[idx].dd);
    current.pop();
    dfs(idx + 1, sum);
  }
  dfs(0, 0);
  return best ? best.items : null;
}
function pickBestOnePerGroup(pool, forbiddenCodes = new Set(), mode = "max") {
  const available = pool.filter((d) => !forbiddenCodes.has(d.code));
  const byGroup = new Map();
  for (const g of ALL_GROUPS) byGroup.set(g, []);
  for (const item of available) {
    if (byGroup.has(item.group)) {
      byGroup.get(item.group).push(item);
    }
  }
  for (const g of ALL_GROUPS) {
    const arr = byGroup.get(g) || [];
    if (arr.length === 0) return null;
    if (mode === "max") {
      arr.sort(compareDivesByDdAndEntry);
    } else {
      arr.sort((a, b) => {
        if (Math.abs(a.dd - b.dd) > 1e-9) return a.dd - b.dd;
        const aHands = isHandsFirst(a.code) ? 1 : 0;
        const bHands = isHandsFirst(b.code) ? 1 : 0;
        if (bHands !== aHands) return bHands - aHands;
        return a.label.localeCompare(b.label);
      });
    }
  }
  const choicesPerGroup = ALL_GROUPS.map((g) => byGroup.get(g).slice(0, 4));
  let best = null;
  const current = [];
  function dfs(gIdx, sum) {
    if (gIdx === ALL_GROUPS.length) {
      if (!best) {
        best = { items: [...current], sum };
        return;
      }
      if (mode === "max") {
        if (isBetterSelection(current, sum, best.items, best.sum)) {
          best = { items: [...current], sum };
        }
      } else {
        if (Math.abs(sum - best.sum) <= 1e-9) {
          if (countHandsFirst(current) > countHandsFirst(best.items)) {
            best = { items: [...current], sum };
          }
        } else if (sum < best.sum) {
          best = { items: [...current], sum };
        }
      }
      return;
    }
    for (const cand of choicesPerGroup[gIdx]) {
      current.push(cand);
      dfs(gIdx + 1, sum + cand.dd);
      current.pop();
    }
  }
  dfs(0, 0);
  return best ? best.items : null;
}
function pickOptionalSetForTenOrEleven(pool, forbiddenCodes, optionalCount) {
  const baseFive = pickBestOnePerGroup(pool, forbiddenCodes, "max");
  if (!baseFive) return null;
  const extraNeeded = Math.max(0, optionalCount - baseFive.length);
  if (extraNeeded === 0) {
    return [...baseFive].sort(compareDivesByDdAndEntry);
  }
  const usedCodes = new Set([...forbiddenCodes, ...baseFive.map((d) => d.code)]);
  const extras = pool
    .filter((d) => !usedCodes.has(d.code))
    .sort(compareDivesByDdAndEntry)
    .slice(0, extraNeeded);
  if (extras.length < extraNeeded) return null;
  return [...baseFive, ...extras].sort(compareDivesByDdAndEntry);
}
function getHighestDdList(count, height) {
  const sorted = getCheckedDivesForHeight(height);
  if (sorted.length === 0) {
    return {
      list: [],
      total: 0,
      voluntarySubtotal: 0,
      optionalSubtotal: 0,
      voluntaryCapped: false,
      meetsRules: false,
      missingNote: state.handsFirstOnly
        ? "Check off hands-first dives in the checklist first."
        : "Check off dives in the checklist first.",
    };
  }
  if (!state.voluntaryEnabled) {
    return scoreArrangement(sorted.slice(0, count), count, false);
  }
  const { voluntaryCount, optionalCount, groupTotalCap } =
    getVoluntaryConfig(count);
  if (count === 6) {
    const groupDives = sorted
      .filter((d) => d.group === state.designatedGroup)
      .sort(compareDivesByDdAndEntry);
    if (groupDives.length === 0) {
      return {
        list: [],
        total: 0,
        voluntarySubtotal: 0,
        optionalSubtotal: 0,
        voluntaryCapped: false,
        meetsRules: false,
        missingNote: `No checked ${state.handsFirstOnly ? "hands-first " : ""}dives in ${state.designatedGroup} for Dive 1 (${height}).`,
      };
    }
    const candidateVols = [];
    const seenVolCodes = new Set();
    for (const d of [...groupDives].reverse()) {
      if (!seenVolCodes.has(d.code)) {
        seenVolCodes.add(d.code);
        candidateVols.push(d);
      }
    }
    let bestResult = null;
    for (const volDive of candidateVols) {
      const usedCodes = new Set([volDive.code]);
      const optionals = pickBestWithGroupCount(sorted, optionalCount, 4, usedCodes);
      if (!optionals) continue;
      const candidateScore = scoreArrangement([volDive, ...optionals], count, true);
      if (
        !bestResult ||
        isBetterSelection(
          candidateScore.list,
          candidateScore.total,
          bestResult.list,
          bestResult.total
        )
      ) {
        bestResult = candidateScore;
      }
    }
    if (!bestResult) {
      return {
        list: [],
        total: 0,
        voluntarySubtotal: 0,
        optionalSubtotal: 0,
        voluntaryCapped: false,
        meetsRules: false,
        missingNote: "Need enough distinct checked dives across at least 4 groups for the 5 optionals.",
      };
    }
    return bestResult;
  }
  if (count === 10 || count === 11) {
    const byGroup = new Map();
    for (const g of ALL_GROUPS) {
      const items = sorted
        .filter((d) => d.group === g)
        .sort((a, b) => {
          if (Math.abs(a.dd - b.dd) > 1e-9) return a.dd - b.dd;
          const aHands = isHandsFirst(a.code) ? 1 : 0;
          const bHands = isHandsFirst(b.code) ? 1 : 0;
          if (bHands !== aHands) return bHands - aHands;
          return a.label.localeCompare(b.label);
        });
      if (items.length === 0) {
        return {
          list: [],
          total: 0,
          voluntarySubtotal: 0,
          optionalSubtotal: 0,
          voluntaryCapped: false,
          meetsRules: false,
          missingNote: "Need at least 1 checked dive in each of the 5 groups for the 5 voluntaries.",
        };
      }
      byGroup.set(g, items.slice(0, 3));
    }
    let bestResult = null;
    const volCurrent = [];
    function searchVolGroups(gIdx) {
      if (gIdx === ALL_GROUPS.length) {
        const volCodes = new Set(volCurrent.map((d) => d.code));
        const optionals = pickOptionalSetForTenOrEleven(sorted, volCodes, optionalCount);
        if (!optionals) return;
        const volOrdered = [...volCurrent].sort((a, b) => a.dd - b.dd);
        const candidateScore = scoreArrangement([...volOrdered, ...optionals], count, true);
        if (typeof groupTotalCap === "number") {
          candidateScore.voluntaryCapped =
            volCurrent.reduce((s, d) => s + d.dd, 0) > groupTotalCap;
        }
        if (
          !bestResult ||
          isBetterSelection(
            candidateScore.list,
            candidateScore.total,
            bestResult.list,
            bestResult.total
          )
        ) {
          bestResult = candidateScore;
        }
        return;
      }
      for (const item of byGroup.get(ALL_GROUPS[gIdx])) {
        volCurrent.push(item);
        searchVolGroups(gIdx + 1);
        volCurrent.pop();
      }
    }
    searchVolGroups(0);
    if (!bestResult) {
      return {
        list: [],
        total: 0,
        voluntarySubtotal: 0,
        optionalSubtotal: 0,
        voluntaryCapped: false,
        meetsRules: false,
        missingNote: `Need enough distinct checked dives across all 5 groups for 5 voluntaries and ${optionalCount} optionals.`,
      };
    }
    return bestResult;
  }
  return scoreArrangement(
    sorted.slice(0, voluntaryCount + optionalCount),
    count,
    true
  );
}
function renderBestListPreview() {
  const count = Number(els.diveCount.value);
  const height = els.boardHeight.value;
  const { voluntaryCount } = getVoluntaryConfig(count);
  const {
    list: bestList,
    total: bestSum,
    voluntarySubtotal,
    optionalSubtotal,
    voluntaryCapped,
    meetsRules,
    missingNote,
  } = getHighestDdList(count, height);
  if (bestList.length === 0 || !meetsRules) {
    els.bestListPreview.innerHTML = `<p><strong>Highest DD:</strong> 0.0 — ${missingNote || `Check off dives below to calculate your top ${count}-dive list.`}</p>`;
    return;
  }
  const volPicks = state.voluntaryEnabled ? bestList.slice(0, voluntaryCount) : [];
  const optPicks = state.voluntaryEnabled ? bestList.slice(voluntaryCount) : bestList;
  const breakdownHtml = state.voluntaryEnabled
    ? `<p><small>Voluntaries (1–${voluntaryCount}): ${volPicks.map((d) => `${d.label} (${d.dd.toFixed(1)})`).join(", ")} — <strong>Vol DD: ${voluntarySubtotal.toFixed(1)}</strong>${voluntaryCapped ? " [capped]" : ""}<br>Optionals (${voluntaryCount + 1}–${bestList.length}): ${optPicks.map((d) => `${d.label} (${d.dd.toFixed(1)})`).join(", ")} — <strong>Opt DD: ${optionalSubtotal.toFixed(1)}</strong></small></p>`
    : `<p><small>Top picks: ${bestList.map((d) => `${d.label} (${d.dd.toFixed(1)})`).join(", ")}</small></p>`;
  els.bestListPreview.innerHTML = `
    <p><strong>Highest DD:</strong> ${bestSum.toFixed(1)}</p>
    ${breakdownHtml}
    <button type="button" id="fill-best-list-btn">Fill List With Top Dives</button>
  `;
}
function buildHeightChecklistGroup(heightLabel, heightKey) {
  const section = document.createElement("div");
  section.className = "height-checklist-block";
  const heading = document.createElement("h3");
  heading.textContent = heightLabel;
  section.appendChild(heading);
  const row = document.createElement("div");
  row.className = "category-dropdown-row";
  for (const category of CATEGORY_GROUPS) {
    const matchingDives = state.dives.filter((dive) => {
      if (getCategoryForDive(dive) !== category) return false;
      const heightMap = dive.dd?.[heightKey] || {};
      return ["A", "B", "C", "D"].some((pos) => typeof heightMap[pos] === "number");
    });
    const details = document.createElement("details");
    details.className = "category-dropdown";
    const summary = document.createElement("summary");
    summary.textContent = category;
    details.appendChild(summary);
    const list = document.createElement("div");
    list.className = "category-dive-list";
    for (const dive of matchingDives) {
      const heightMap = dive.dd?.[heightKey] || {};
      const availablePositions = ["A", "B", "C", "D"].filter(
        (pos) => typeof heightMap[pos] === "number"
      );
      const diveItem = document.createElement("div");
      diveItem.className = "checklist-dive";
      const title = document.createElement("strong");
      title.textContent = `${dive.code} — ${dive.name}`;
      diveItem.appendChild(title);
      const posGroup = document.createElement("div");
      posGroup.className = "checklist-positions";
      for (const pos of availablePositions) {
        const key = makeDiveKey(dive.code, pos, heightKey);
        const dd = heightMap[pos];
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "dive-checkbox";
        checkbox.dataset.key = key;
        checkbox.checked = state.checkedKeys.has(key);
        label.append(checkbox, ` ${pos} (${dd.toFixed(1)})`);
        posGroup.appendChild(label);
      }
      diveItem.appendChild(posGroup);
      list.appendChild(diveItem);
    }
    details.appendChild(list);
    row.appendChild(details);
  }
  section.appendChild(row);
  return section;
}
function renderChecklist() {
  els.diveChecklist.innerHTML = "";
  const wrapper = document.createElement("div");
  wrapper.className = "checklist-boards-stack";
  wrapper.append(
    buildHeightChecklistGroup("1 Meter", "1m"),
    buildHeightChecklistGroup("3 Meter", "3m")
  );
  els.diveChecklist.appendChild(wrapper);
  renderBestListPreview();
}
function applyBestListToInputs() {
  const count = Number(els.diveCount.value);
  const height = els.boardHeight.value;
  const { list: bestList, meetsRules } = getHighestDdList(count, height);
  if (!meetsRules) return;
  const inputs = [...els.diveInputs.querySelectorAll(".dive-input")];
  inputs.forEach((input, idx) => {
    input.value = bestList[idx] ? bestList[idx].label : "";
  });
  recalculateTotalDd();
}
function attachEvents() {
  document.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  els.diveCount.addEventListener("change", () => {
    saveSettings();
    updateToggleButtonsUi();
    renderInputRows(Number(els.diveCount.value));
    renderBestListPreview();
  });
  els.boardHeight.addEventListener("change", () => {
    saveSettings();
    recalculateTotalDd();
    renderBestListPreview();
  });
  els.voluntaryBtn.addEventListener("click", () => {
    state.voluntaryEnabled = !state.voluntaryEnabled;
    saveSettings();
    updateToggleButtonsUi();
    renderInputRows(Number(els.diveCount.value));
    renderBestListPreview();
  });
  els.designatedGroupSelect.addEventListener("change", (event) => {
    state.designatedGroup = event.target.value;
    saveSettings();
    updateToggleButtonsUi();
    renderInputRows(Number(els.diveCount.value));
    renderBestListPreview();
  });
  els.handsFirstBtn.addEventListener("click", () => {
    state.handsFirstOnly = !state.handsFirstOnly;
    saveSettings();
    updateToggleButtonsUi();
    renderBestListPreview();
  });
  els.diveInputs.addEventListener("input", (event) => {
    if (event.target.classList.contains("dive-input")) {
      recalculateTotalDd();
    }
  });
  els.clearDivesBtn.addEventListener("click", () => {
    els.diveInputs.querySelectorAll(".dive-input").forEach((input) => {
      input.value = "";
    });
    recalculateTotalDd();
  });
  els.diveChecklist.addEventListener("change", (event) => {
    if (!event.target.classList.contains("dive-checkbox")) return;
    const key = event.target.dataset.key;
    if (event.target.checked) {
      state.checkedKeys.add(key);
    } else {
      state.checkedKeys.delete(key);
    }
    saveCheckedKeys();
    renderBestListPreview();
  });
  document.addEventListener("click", (event) => {
    if (event.target.id === "fill-best-list-btn") {
      applyBestListToInputs();
    }
  });
}
async function init() {
  loadCheckedKeys();
  loadSettings();
  updateToggleButtonsUi();
  attachEvents();
  renderInputRows(Number(els.diveCount.value));
  try {
    const response = await fetch("./dives.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    state.dives = Array.isArray(data.dives) ? data.dives : [];
    state.byCode = new Map(state.dives.map((d) => [String(d.code), d]));
    renderChecklist();
    recalculateTotalDd();
  } catch (err) {
    els.diveChecklist.innerHTML = `<p>Could not load <code>dives.json</code> (${err.message}). Make sure you are running a local server rather than opening <code>file://</code> directly.</p>`;
  }
}
init();
