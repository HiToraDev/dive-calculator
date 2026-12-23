const STORAGE_KEY = "diveCalculatorCheckedDivesV2";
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
