/**
   Travel Satthii for India - Main Application Logic
   Handles tab switching, planner rendering, offline voice synthesiser, and the budget tracker.
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- STATE MANAGEMENT ---
  let currentPlan = null;
  let expenses = JSON.parse(localStorage.getItem("tb_expenses")) || [];
  let budgetTrackerLimit = parseFloat(localStorage.getItem("tb_budget_limit")) || 3000;

  // --- INITIALIZE UI ---
  initTabs();
  initPlannerForm();
  initHiddenGems();
  initScamAlerts();
  initPhrases();
  initBudgetTracker();

  // Highlight active sidebar navigation based on visible tab
  function initTabs() {
    const navButtons = document.querySelectorAll("[data-tab]");
    const sections = document.querySelectorAll(".app-section");

    navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTab = btn.getAttribute("data-tab");

        // Toggle active buttons
        navButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        // Toggle sections
        sections.forEach(sec => {
          if (sec.id === `${targetTab}-section`) {
            sec.classList.remove("hidden");
            sec.classList.add("fade-in");
          } else {
            sec.classList.add("hidden");
            sec.classList.remove("fade-in");
          }
        });

        // Trigger adjustments if loading the tracker tab
        if (targetTab === "tracker") {
          renderTrackerSummary();
          renderExpensesList();
        }
      });
    });

    // Handle Quick Action button clicks on the Dashboard
    const quickPlanBtns = document.querySelectorAll(".quick-plan-card");
    quickPlanBtns.forEach(card => {
      card.addEventListener("click", () => {
        const city = card.getAttribute("data-city");
        const budget = card.getAttribute("data-budget");
        const days = card.getAttribute("data-days");

        // Fill form fields
        document.getElementById("plan-city").value = city;
        document.getElementById("plan-budget").value = budget;
        document.getElementById("plan-duration").value = days;

        // Switch tab to planner
        const plannerBtn = document.querySelector("[data-tab='planner']");
        if (plannerBtn) plannerBtn.click();

        // Auto trigger plan generation
        document.getElementById("generate-plan-btn").click();
      });
    });
  }

  // --- AUTO TRIP PLANNER ---
  function initPlannerForm() {
    const generateBtn = document.getElementById("generate-plan-btn");
    if (!generateBtn) return;

    generateBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const cityKey = document.getElementById("plan-city").value;
      const budget = parseFloat(document.getElementById("plan-budget").value);
      const duration = parseInt(document.getElementById("plan-duration").value);
      const style = document.getElementById("plan-style").value;

      if (isNaN(budget) || budget <= 0) {
        alert("Please enter a valid budget in Rupees (₹).");
        return;
      }
      if (isNaN(duration) || duration <= 0 || duration > 14) {
        alert("Please enter a duration between 1 and 14 days.");
        return;
      }

      // Generate Plan using static planner class
      const plan = BudgetTripPlanner.plan(cityKey, budget, duration, style);
      currentPlan = plan;

      renderItineraryResult(plan);
    });
  }

  function renderItineraryResult(plan) {
    const resultContainer = document.getElementById("planner-result");
    resultContainer.classList.remove("hidden");
    resultContainer.scrollIntoView({ behavior: "smooth" });

    // Header info
    document.getElementById("res-city-name").innerText = plan.cityName;
    document.getElementById("res-tagline").innerText = plan.tagline;
    document.getElementById("res-budget-style").innerHTML = `₹${plan.totalBudget} • ${plan.durationDays} Days • <span class="capitalize">${plan.travelStyle}</span>`;

    // Warnings and Hacks
    const warningBox = document.getElementById("res-warnings");
    warningBox.innerHTML = "";
    if (plan.isExtremeBudget) {
      warningBox.classList.remove("hidden");
      
      const alertDiv = document.createElement("div");
      alertDiv.className = "alert alert-warning";
      alertDiv.innerHTML = plan.warnings.join("<br>");
      warningBox.appendChild(alertDiv);

      const hackDiv = document.createElement("div");
      hackDiv.className = "survival-hacks-box";
      hackDiv.innerHTML = `<h4>💡 Survival Hacks Mode</h4><ul>${plan.survivalHacks.map(h => `<li>${h}</li>`).join("")}</ul>`;
      warningBox.appendChild(hackDiv);
    } else {
      warningBox.classList.add("hidden");
    }

    // Dynamic Chart / Cost Breakdown List
    const breakdown = plan.budgetBreakdown;
    document.getElementById("breakdown-stay-val").innerText = `₹${breakdown.stay}`;
    document.getElementById("breakdown-food-val").innerText = `₹${breakdown.food}`;
    document.getElementById("breakdown-trans-val").innerText = `₹${breakdown.transport}`;
    document.getElementById("breakdown-activities-val").innerText = `₹${breakdown.activities}`;

    // Update graphical rings / progress fills
    updateProgressFill("progress-stay", breakdown.stay, breakdown.total);
    updateProgressFill("progress-food", breakdown.food, breakdown.total);
    updateProgressFill("progress-trans", breakdown.transport, breakdown.total);
    updateProgressFill("progress-activities", breakdown.activities, breakdown.total);

    // City Specific Tips
    const tipsList = document.getElementById("res-city-tips");
    tipsList.innerHTML = plan.cityTips.map(tip => `<li>${tip}</li>`).join("");

    // Setup Itinerary Days Timeline
    const timelineContainer = document.getElementById("itinerary-timeline");
    timelineContainer.innerHTML = "";

    plan.itinerary.forEach(day => {
      const dayCard = document.createElement("div");
      dayCard.className = "timeline-day-card glass-card";
      dayCard.innerHTML = `
        <div class="day-badge">Day ${day.dayNum}</div>
        <div class="timeline-slot">
          <div class="slot-title">🌅 Morning</div>
          <p class="slot-text">${day.morning}</p>
        </div>
        <div class="timeline-slot">
          <div class="slot-title">☀️ Afternoon</div>
          <p class="slot-text">${day.afternoon}</p>
        </div>
        <div class="timeline-slot">
          <div class="slot-title">🌆 Evening</div>
          <p class="slot-text">${day.evening}</p>
        </div>
        <div class="timeline-slot">
          <div class="slot-title">🌃 Night</div>
          <p class="slot-text">${day.night}</p>
        </div>
      `;
      timelineContainer.appendChild(dayCard);
    });

    // Hook Up: Load planned costs button
    const loadWalletBtn = document.getElementById("load-wallet-btn");
    loadWalletBtn.onclick = () => {
      expenses = [
        { id: Date.now() + 1, name: `${plan.cityName} Stay (Planned)`, amount: breakdown.stay, category: "stay", date: new Date().toLocaleDateString() },
        { id: Date.now() + 2, name: `Street Food / Meals (Planned)`, amount: breakdown.food, category: "food", date: new Date().toLocaleDateString() },
        { id: Date.now() + 3, name: `Local Transport (Planned)`, amount: breakdown.transport, category: "transport", date: new Date().toLocaleDateString() },
        { id: Date.now() + 4, name: `Monument Entry & Misc (Planned)`, amount: breakdown.activities, category: "activities", date: new Date().toLocaleDateString() }
      ];
      budgetTrackerLimit = plan.totalBudget;
      localStorage.setItem("tb_expenses", JSON.stringify(expenses));
      localStorage.setItem("tb_budget_limit", budgetTrackerLimit.toString());
      
      alert(`🎉 Budget Loaded! ${expenses.length} planned expense targets added to your Travel Wallet tracker.`);
      
      // Auto redirect to tracker
      const trackerBtn = document.querySelector("[data-tab='tracker']");
      if (trackerBtn) trackerBtn.click();
    };
  }

  function updateProgressFill(elemId, part, whole) {
    const elem = document.getElementById(elemId);
    if (!elem) return;
    const percentage = Math.min(100, Math.max(0, (part / whole) * 100));
    elem.style.width = `${percentage}%`;
  }

  // --- LOCAL HIDDEN PLACES (GEMS) ---
  function initHiddenGems() {
    const cityFilter = document.getElementById("gem-city-filter");
    const grid = document.getElementById("gems-grid");

    function renderGems(filter = "all") {
      grid.innerHTML = "";
      const filtered = TRAVEL_DATA.gems.filter(g => filter === "all" || g.city === filter);

      filtered.forEach(gem => {
        const card = document.createElement("div");
        card.className = "gem-card glass-card fade-in";
        card.innerHTML = `
          <div class="gem-header">
            <span class="gem-cat-badge">${gem.category}</span>
            <span class="gem-cost-badge">${gem.cost}</span>
          </div>
          <h3>${gem.name}</h3>
          <p class="gem-desc">${gem.description}</p>
          <div class="gem-meta">
            <div><strong>📍 Budget Route:</strong> ${gem.howToGet}</div>
            <div class="gem-safety"><strong>🛡️ Safety Index:</strong> ${gem.safetyRating}</div>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    cityFilter.addEventListener("change", (e) => {
      renderGems(e.target.value);
    });

    renderGems("all");
  }

  // --- SCAM ALERTS & TOURIST SAFETY ---
  function initScamAlerts() {
    const cityFilter = document.getElementById("scam-city-filter");
    const grid = document.getElementById("scams-grid");

    function renderScams(filter = "all") {
      grid.innerHTML = "";
      const filtered = TRAVEL_DATA.scams.filter(s => filter === "all" || s.city === filter);

      filtered.forEach(scam => {
        const card = document.createElement("div");
        card.className = "scam-card glass-card fade-in";
        card.innerHTML = `
          <div class="scam-header">
            <h3 class="scam-title">⚠️ ${scam.title}</h3>
            <span class="scam-badge-danger">${scam.threatLevel} Risk</span>
          </div>
          <div class="scam-body">
            <div class="scam-scenario">
              <strong>The Trap:</strong>
              <p>${scam.commonScenario}</p>
            </div>
            <div class="scam-rescue">
              <strong>🛡️ How to Evade:</strong>
              <p>${scam.rescueTip}</p>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });
    }

    cityFilter.addEventListener("change", (e) => {
      renderScams(e.target.value);
    });

    renderScams("all");
  }

  // --- OFFLINE PHRASES & SPEECH SYNTHESIS ---
  function initPhrases() {
    const listContainer = document.getElementById("phrases-list");
    const langSelect = document.getElementById("phrase-lang-select");
    const tabSelectors = document.querySelectorAll(".phrase-type-tab");
    
    let currentType = "emergency";

    function getPhraseTranslations(phrase, langCode) {
      switch (langCode) {
        case "hi": return { text: phrase.hindi, speakText: phrase.pronunciation };
        case "kn": return { text: phrase.kannada, speakText: phrase.kannada.split("(")[0] };
        case "ta": return { text: phrase.tamil, speakText: phrase.tamil.split("(")[0] };
        case "mr": return { text: phrase.marathi, speakText: phrase.marathi.split("(")[0] };
        case "bn": return { text: phrase.bengali, speakText: phrase.bengali.split("(")[0] };
        default: return { text: phrase.hindi, speakText: phrase.pronunciation };
      }
    }

    function renderPhrases() {
      listContainer.innerHTML = "";
      const selectedLang = langSelect.value;
      const phrases = TRAVEL_DATA.phrasebook[currentType] || [];

      phrases.forEach(item => {
        const card = document.createElement("div");
        card.className = "phrase-card glass-card fade-in";
        
        const langData = getPhraseTranslations(item, selectedLang);

        card.innerHTML = `
          <div class="phrase-main">
            <div class="phrase-eng">"${item.english}"</div>
            <div class="phrase-translit">Pronounce: <em>${item.pronunciation}</em></div>
            <div class="phrase-native">${langData.text}</div>
          </div>
          <button class="speak-btn button-primary-sm" title="Play audible pronunciation">
            🔊 Play
          </button>
        `;

        // TTS voice triggers
        const speakBtn = card.querySelector(".speak-btn");
        speakBtn.addEventListener("click", () => {
          speakText(langData.speakText, selectedLang, speakBtn);
        });

        listContainer.appendChild(card);
      });
    }

    tabSelectors.forEach(btn => {
      btn.addEventListener("click", () => {
        tabSelectors.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentType = btn.getAttribute("data-type");
        renderPhrases();
      });
    });

    langSelect.addEventListener("change", renderPhrases);
    renderPhrases();
  }

  // Speak Synthesis algorithm
  function speakText(text, langCode, buttonElement) {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech not supported on this browser.");
      return;
    }

    // Cancel current speaking
    window.speechSynthesis.cancel();

    // Map language locales
    const locales = {
      "hi": "hi-IN",
      "kn": "kn-IN",
      "ta": "ta-IN",
      "mr": "mr-IN",
      "bn": "bn-IN"
    };

    const targetLocale = locales[langCode] || "hi-IN";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLocale;
    utterance.rate = 0.85; // Slow down slightly for easier learning
    utterance.pitch = 1.0;

    // Try finding a suitable native voice in the browser cache
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.includes(targetLocale) || v.lang.includes(langCode));
    if (voice) {
      utterance.voice = voice;
    }

    // visual animation on speaking
    utterance.onstart = () => {
      buttonElement.classList.add("speaking");
      buttonElement.innerText = "🗣️ Playing...";
    };

    utterance.onend = () => {
      buttonElement.classList.remove("speaking");
      buttonElement.innerText = "🔊 Play";
    };

    utterance.onerror = () => {
      buttonElement.classList.remove("speaking");
      buttonElement.innerText = "🔊 Play";
    };

    window.speechSynthesis.speak(utterance);
  }

  // Pre-load voices for speech api
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  // --- BUDGET TRACKER ---
  function initBudgetTracker() {
    const expenseForm = document.getElementById("expense-form");
    if (!expenseForm) return;

    expenseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("exp-name").value.trim();
      const amount = parseFloat(document.getElementById("exp-amount").value);
      const category = document.getElementById("exp-category").value;

      if (!name || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid item name and numeric amount.");
        return;
      }

      const item = {
        id: Date.now(),
        name,
        amount,
        category,
        date: new Date().toLocaleDateString()
      };

      expenses.unshift(item); // insert at top
      localStorage.setItem("tb_expenses", JSON.stringify(expenses));
      
      expenseForm.reset();
      renderTrackerSummary();
      renderExpensesList();
    });

    // Custom limit setter
    const setLimitBtn = document.getElementById("set-limit-btn");
    setLimitBtn.addEventListener("click", () => {
      const newLimit = parseFloat(prompt("Enter your total Trip Budget Target (₹):", budgetTrackerLimit.toString()));
      if (!isNaN(newLimit) && newLimit > 0) {
        budgetTrackerLimit = newLimit;
        localStorage.setItem("tb_budget_limit", budgetTrackerLimit.toString());
        renderTrackerSummary();
      }
    });

    // Reset tracker wallet completely
    const resetTrackerBtn = document.getElementById("reset-tracker-btn");
    resetTrackerBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear your current Travel Wallet expenses? This cannot be undone.")) {
        expenses = [];
        localStorage.setItem("tb_expenses", JSON.stringify([]));
        renderTrackerSummary();
        renderExpensesList();
      }
    });

    renderTrackerSummary();
    renderExpensesList();
  }

  function renderTrackerSummary() {
    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const balance = budgetTrackerLimit - totalSpent;
    const progressPercent = Math.min(100, Math.max(0, (totalSpent / budgetTrackerLimit) * 100));

    document.getElementById("tracker-spent").innerText = `₹${totalSpent.toFixed(0)}`;
    document.getElementById("tracker-limit").innerText = `₹${budgetTrackerLimit.toFixed(0)}`;
    
    const balanceVal = document.getElementById("tracker-balance");
    balanceVal.innerText = `₹${balance.toFixed(0)}`;
    
    if (balance < 0) {
      balanceVal.className = "text-danger-pulse";
    } else {
      balanceVal.className = "text-success";
    }

    const fillBar = document.getElementById("tracker-progress-fill");
    fillBar.style.width = `${progressPercent}%`;

    // Visual warning when limit exceeded
    if (progressPercent >= 90) {
      fillBar.style.backgroundColor = "var(--accent-sunset-2)";
    } else {
      fillBar.style.backgroundColor = "var(--accent-neon-teal)";
    }
  }

  function renderExpensesList() {
    const list = document.getElementById("expenses-list");
    list.innerHTML = "";

    if (expenses.length === 0) {
      list.innerHTML = `<div class="empty-tracker-message">Your digital wallet is empty. Log your first expense or load planned costs!</div>`;
      return;
    }

    expenses.forEach(item => {
      const row = document.createElement("div");
      row.className = "expense-item glass-card fade-in";
      
      const icons = {
        stay: "🏨",
        food: "🍲",
        transport: "🚌",
        activities: "🎟️",
        misc: "🛍️"
      };

      row.innerHTML = `
        <div class="exp-icon-title">
          <span class="exp-category-icon">${icons[item.category] || "💸"}</span>
          <div>
            <div class="exp-title-name">${item.name}</div>
            <div class="exp-meta-date">${item.date} • <span class="capitalize">${item.category}</span></div>
          </div>
        </div>
        <div class="exp-amount-actions">
          <span class="exp-item-amt">₹${item.amount}</span>
          <button class="btn-delete-expense" title="Delete expense">×</button>
        </div>
      `;

      row.querySelector(".btn-delete-expense").onclick = () => {
        expenses = expenses.filter(e => e.id !== item.id);
        localStorage.setItem("tb_expenses", JSON.stringify(expenses));
        renderTrackerSummary();
        renderExpensesList();
      };

      list.appendChild(row);
    });
  }
});
