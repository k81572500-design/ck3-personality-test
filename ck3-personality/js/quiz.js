// ============================================================
// CK3 性格测试 — 评分引擎
// ============================================================

class QuizEngine {
  constructor() {
    this.order = [];
    this.currentIndex = 0;
    this.answers = {};
    this.scores = {};
    this.finished = false;
  }

  start() {
    this.order = Array.from({ length: QUESTIONS.length }, (_, i) => i);
    // Fisher-Yates shuffle
    for (let i = this.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.order[i], this.order[j]] = [this.order[j], this.order[i]];
    }
    this.currentIndex = 0;
    this.answers = {};
    this.scores = {};
    this.finished = false;

    Object.keys(TRAIT_MAP).forEach(id => { this.scores[id] = 0; });
  }

  getCurrentQuestion() {
    if (this.currentIndex >= this.order.length) return null;
    const qi = this.order[this.currentIndex];
    return { ...QUESTIONS[qi], index: qi };
  }

  getQuestion(n) {
    if (n >= this.order.length) return null;
    const qi = this.order[n];
    return { ...QUESTIONS[qi], index: qi };
  }

  getProgress() {
    return { current: this.currentIndex, total: this.order.length };
  }

  answer(chosenTraitId) {
    if (this.finished) return false;
    const q = this.getCurrentQuestion();
    if (!q) return false;

    this.answers[this.currentIndex] = chosenTraitId;
    this.scores[chosenTraitId] = (this.scores[chosenTraitId] || 0) + 1;
    this.currentIndex++;

    if (this.currentIndex >= this.order.length) {
      this.finished = true;
    }
    return true;
  }

  getCurrentScores() {
    const result = {};
    for (const group of TRAIT_GROUPS) {
      const totalQuestions = QUESTIONS.filter(q => q.groupId === group.groupId).length;
      for (const traitId of group.traits) {
        const score = this.scores[traitId] || 0;
        result[traitId] = {
          score,
          total: totalQuestions,
          percentage: totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
        };
      }
    }
    return result;
  }

  getResults() {
    const scores = this.getCurrentScores();
    const groupWinners = [];

    for (const group of TRAIT_GROUPS) {
      let bestTrait = null;
      let bestScore = -1;

      for (const traitId of group.traits) {
        const s = this.scores[traitId] || 0;
        if (s > bestScore) {
          bestScore = s;
          bestTrait = traitId;
        } else if (s === bestScore && bestTrait) {
          const aRank = TIE_BREAKER.indexOf(traitId);
          const bRank = TIE_BREAKER.indexOf(bestTrait);
          if (aRank >= 0 && bRank >= 0 && aRank < bRank) {
            bestTrait = traitId;
          }
        }
      }

      groupWinners.push({
        groupId: group.groupId,
        winnerId: bestTrait,
        details: group.traits.map(tid => ({
          traitId: tid,
          ...scores[tid],
        })),
      });
    }

    const top3 = [...groupWinners]
      .map(w => ({
        groupId: w.groupId,
        traitId: w.winnerId,
        percentage: scores[w.winnerId].percentage,
      }))
      .sort((a, b) => {
        if (a.percentage !== b.percentage) return b.percentage - a.percentage;
        const aRank = TIE_BREAKER.indexOf(a.traitId);
        const bRank = TIE_BREAKER.indexOf(b.traitId);
        return (aRank >= 0 ? aRank : 999) - (bRank >= 0 ? bRank : 999);
      })
      .slice(0, 3);

    return {
      scores,
      groupWinners,
      top3,
      totalQuestions: this.order.length,
    };
  }
}
