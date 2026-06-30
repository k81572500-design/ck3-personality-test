// ============================================================
// CK3 性格测试 — 统计管理器
// ============================================================

const STATS_KEY = 'ck3_personality_stats';
const HISTORY_KEY = 'ck3_personality_history';

const SEED_STATS = {
  diligent: 72, temperate: 65, gregarious: 68, ambitious: 55, sadistic: 31,
  brave: 60, calm: 58, patient: 48, just: 45, vengeful: 42, stubborn: 38,
  wrathful: 35, zealous: 33, humble: 40, content: 30, generous: 44,
  forgiving: 42, fickle: 36, eccentric: 22, callous: 28, lustful: 38,
  deceitful: 35, arrogant: 32, arbitrary: 30, impatient: 28, greedy: 25,
  gluttonous: 24, shy: 20, chaste: 18, compassionate: 34, paranoid: 22,
  trusting: 16, craven: 14, lazy: 18, cynical: 26, honest: 28,
};

const StatsManager = {
  saveResult(top3) {
    const stats = this.getLocalStats();
    top3.forEach(t => {
      stats[t.traitId] = (stats[t.traitId] || 0) + 1;
    });
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));

    const history = this.getHistory();
    history.unshift({
      date: new Date().toISOString(),
      top3: top3.map(t => ({
        traitId: t.traitId,
        name: TRAIT_MAP[t.traitId].name,
        percentage: t.percentage,
      })),
    });
    if (history.length > 20) history.length = 20;
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    return stats;
  },

  getLocalStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  getGlobalStats() {
    const local = this.getLocalStats();
    const merged = {};

    const allTraits = Object.keys(TRAIT_MAP);
    let localMax = 0;
    allTraits.forEach(id => {
      localMax = Math.max(localMax, local[id] || 0);
    });

    const seedTotal = Object.values(SEED_STATS).reduce((a, b) => a + b, 0);
    const localTotal = Object.values(local).reduce((a, b) => a + b, 0) + 1;

    allTraits.forEach(id => {
      const seedVal = (SEED_STATS[id] || 20) / seedTotal * localTotal;
      const localVal = local[id] || 0;
      merged[id] = Math.round(seedVal * 0.6 + localVal * 0.4);
    });

    return merged;
  },

  getHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  clearAll() {
    localStorage.removeItem(STATS_KEY);
    localStorage.removeItem(HISTORY_KEY);
  },
};
