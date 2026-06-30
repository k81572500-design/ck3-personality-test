// ============================================================
// CK3 性格测试 — UI 控制器
// ============================================================

const UI = {
  engine: null,
  currentPage: 'home',

  init() {
    document.getElementById('btn-start').addEventListener('click', () => {
      this.engine = new QuizEngine();
      this.engine.start();
      this.showPage('quiz');
      this.renderCurrentQuestion();
    });

    document.getElementById('btn-option-a').addEventListener('click', () => {
      this.handleAnswer(0);
    });
    document.getElementById('btn-option-b').addEventListener('click', () => {
      this.handleAnswer(1);
    });

    document.getElementById('btn-card').addEventListener('click', () => {
      this.showPage('card');
    });

    document.getElementById('btn-retry').addEventListener('click', () => {
      this.engine.start();
      this.showPage('quiz');
      this.renderCurrentQuestion();
    });

    document.getElementById('btn-save').addEventListener('click', () => {
      this.saveCardAsImage();
    });

    document.getElementById('btn-share').addEventListener('click', () => {
      this.shareResult();
    });

    document.getElementById('btn-stats').addEventListener('click', () => {
      this.showPage('stats');
    });

    document.getElementById('btn-back-from-stats').addEventListener('click', () => {
      this.showPage('result');
    });
  },

  showPage(id) {
    document.querySelectorAll('.page').forEach(p => { p.style.display = 'none'; });
    const page = document.getElementById('page-' + id);
    if (page) {
      page.style.display = 'block';
      page.scrollIntoView({ behavior: 'smooth' });
    }
    this.currentPage = id;

    if (id === 'stats') this.renderStats();
  },

  handleAnswer(optionIndex) {
    if (!this.engine || this.engine.finished) return;

    const q = this.engine.getCurrentQuestion();
    if (!q) return;

    const chosenTraitId = q.options[optionIndex].traitId;
    this.engine.answer(chosenTraitId);

    if (this.engine.finished) {
      const results = this.engine.getResults();
      StatsManager.saveResult(results.top3);
      this.showPage('result');
      this.renderResults(results);
    } else {
      this.renderCurrentQuestion();
    }
  },

  renderCurrentQuestion() {
    const q = this.engine.getCurrentQuestion();
    if (!q) return;

    const prog = this.engine.getProgress();
    const pct = Math.round((prog.current / prog.total) * 100);
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-text').textContent = `${prog.current + 1} / ${prog.total}`;

    document.getElementById('scenario-text').textContent = q.scenario;
    document.getElementById('btn-option-a').innerHTML =
      `<span class="option-label">A</span><span class="option-text">${q.options[0].text}</span>`;
    document.getElementById('btn-option-b').innerHTML =
      `<span class="option-label">B</span><span class="option-text">${q.options[1].text}</span>`;
  },

  renderResults(results) {
    const topTraitsEl = document.getElementById('top-traits');
    topTraitsEl.innerHTML = results.top3.map((t, i) => {
      const trait = TRAIT_MAP[t.traitId];
      return `
        <div class="trait-card rank-${i + 1}">
          <div class="trait-rank">#${i + 1}</div>
          <div class="trait-icon">${trait.icon}</div>
          <div class="trait-name">${trait.name}</div>
          <div class="trait-percentage">${t.percentage}%</div>
          <div class="trait-desc">${trait.desc}</div>
          <div class="trait-effect">${trait.effect}</div>
        </div>
      `;
    }).join('');

    const dimsEl = document.getElementById('all-dimensions');
    dimsEl.innerHTML = results.groupWinners.map(gw => {
      return `
        <div class="dimension-row">
          ${gw.details.map(d => {
            const trait = TRAIT_MAP[d.traitId];
            const isWinner = d.traitId === gw.winnerId;
            return `
              <div class="dim-item ${isWinner ? 'winner' : ''}">
                <span class="dim-icon">${trait.icon}</span>
                <span class="dim-name">${trait.name}</span>
                <div class="dim-bar-wrap">
                  <div class="dim-bar" style="width:${d.percentage}%"></div>
                </div>
                <span class="dim-pct">${d.percentage}%</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    this.updateCard(results.top3);
  },

  updateCard(top3) {
    const traitsEl = document.getElementById('card-traits');
    traitsEl.innerHTML = top3.map(t => {
      const trait = TRAIT_MAP[t.traitId];
      return `
        <div class="card-trait">
          <span class="card-trait-icon">${trait.icon}</span>
          <span class="card-trait-name">${trait.name}</span>
          <span class="card-trait-pct">${t.percentage}%</span>
        </div>
      `;
    }).join('');
  },

  renderStats() {
    const globalStats = StatsManager.getGlobalStats();
    const history = StatsManager.getHistory();

    const sorted = Object.entries(globalStats)
      .map(([id, count]) => ({ traitId: id, count, ...TRAIT_MAP[id] }))
      .filter(t => t.name)
      .sort((a, b) => b.count - a.count);

    const maxCount = sorted[0]?.count || 1;

    const chartEl = document.getElementById('stats-chart');
    chartEl.innerHTML = sorted.slice(0, 15).map((t, i) => {
      const barWidth = Math.round((t.count / maxCount) * 100);
      return `
        <div class="stats-row">
          <span class="stats-rank">#${i + 1}</span>
          <span class="stats-icon">${t.icon}</span>
          <span class="stats-name">${t.name}</span>
          <div class="stats-bar-wrap">
            <div class="stats-bar" style="width:${barWidth}%"></div>
          </div>
          <span class="stats-count">${t.count}</span>
        </div>
      `;
    }).join('');

    const historyEl = document.getElementById('history-list');
    if (history.length === 0) {
      historyEl.innerHTML = '<p class="no-history">还没有测试记录</p>';
    } else {
      historyEl.innerHTML = history.slice(0, 10).map(h => {
        const date = new Date(h.date);
        const dateStr = `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')}`;
        return `
          <div class="history-item">
            <span class="history-date">${dateStr}</span>
            <span class="history-traits">${h.top3.map(t => t.name).join('、')}</span>
          </div>
        `;
      }).join('');
    }
  },

  async saveCardAsImage() {
    const card = document.getElementById('character-card');
    try {
      const canvas = await html2canvas(card, {
        backgroundColor: '#2B1810',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = 'CK3_统治者性格卡.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      alert('保存图片失败，请尝试截图保存');
    }
  },

  shareResult() {
    const results = this.engine ? this.engine.getResults() : null;
    if (!results) return;

    const names = results.top3.map(t => TRAIT_MAP[t.traitId].name).join('、');
    const text = `🛡️ 我的CK3统治者核心性格：${names} | 来测试你的统治者人格→`;

    if (navigator.share) {
      navigator.share({ title: 'CK3 性格测试', text, url: window.location.href })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => {
        alert('已复制分享文本到剪贴板！');
      }).catch(() => {});
    }
  },
};

// === 页面加载完成后初始化 ===
document.addEventListener('DOMContentLoaded', () => {
  UI.init();
});
