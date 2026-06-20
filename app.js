// Application State Management
let state = {
  activeSection: "dashboard",
  quizStep: 1,
  userData: {
    name: "Student Pilot",
    major: "computerScience",
    gpa: "9-10",
    interests: {},
    competencies: {},
    isAssessmentCompleted: false,
    topMatches: [],
    activeRoadmapId: "",
    completedTasks: {}
  }
};

// Keep references to Chart.js instances to destroy them before re-rendering
let charts = {
  dashboardRadar: null,
  recRadar: null,
  trendSalary: null,
  trendDemand: null
};

// Initializer
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromLocalStorage();
  initializeUI();
  setupEventListeners();
  renderApp();
});

// Load state from local storage
function loadStateFromLocalStorage() {
  const savedState = localStorage.getItem("aero_career_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      if (parsed && parsed.userData) {
        state.userData = { ...state.userData, ...parsed.userData };
      }
    } catch (e) {
      console.error("Failed to load local storage state", e);
    }
  }
}

// Save state to local storage
function saveStateToLocalStorage() {
  localStorage.setItem("aero_career_state", JSON.stringify({ userData: state.userData }));
}

// Initialize UI layout inputs and initial state details
function initializeUI() {
  // 1. Populate interests sliders container dynamically
  const interestsContainer = document.getElementById("interestsSlidersContainer");
  interestsContainer.innerHTML = "";
  SKILLS_LIST.interests.forEach(interest => {
    const userVal = state.userData.interests[interest.key] !== undefined ? state.userData.interests[interest.key] : 5;
    state.userData.interests[interest.key] = userVal; // Ensure initialized
    
    interestsContainer.appendChild(createSliderHTML("interest", interest.key, interest.label, userVal));
  });

  // 2. Populate competencies sliders container dynamically
  const competenciesContainer = document.getElementById("competenciesSlidersContainer");
  competenciesContainer.innerHTML = "";
  SKILLS_LIST.competencies.forEach(comp => {
    const userVal = state.userData.competencies[comp.key] !== undefined ? state.userData.competencies[comp.key] : 5;
    state.userData.competencies[comp.key] = userVal; // Ensure initialized
    
    competenciesContainer.appendChild(createSliderHTML("competency", comp.key, comp.label, userVal));
  });

  // Update input values to match saved states
  document.getElementById("studentNameInput").value = state.userData.name;
  document.getElementById("academicMajor").value = state.userData.major;
  document.getElementById("studentGPA").value = state.userData.gpa;
  
  // Set user profile footer card values
  updateProfileBadge();
  
  // Activate SVG icons
  lucide.createIcons();
}

// Helper to create slider component markup
function createSliderHTML(type, key, label, defaultValue) {
  const container = document.createElement("div");
  container.className = "slider-container";
  
  container.innerHTML = `
    <div class="slider-header">
      <span class="slider-label">${label}</span>
      <span class="slider-value" id="val-${type}-${key}">${defaultValue}</span>
    </div>
    <input type="range" min="0" max="10" value="${defaultValue}" class="slider-input" data-type="${type}" data-key="${key}">
  `;
  
  // Attach slide input updates
  const slider = container.querySelector(".slider-input");
  slider.addEventListener("input", (e) => {
    const val = e.target.value;
    document.getElementById(`val-${type}-${key}`).innerText = val;
    
    if (type === "interest") {
      state.userData.interests[key] = parseInt(val);
    } else {
      state.userData.competencies[key] = parseInt(val);
    }
  });
  
  return container;
}

// Setup global page navigation and wizard action listeners
function setupEventListeners() {
  // Navigation tabs handlers
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-target");
      navigateToSection(target);
    });
  });

  // Form Inputs Update Event Listeners
  document.getElementById("studentNameInput").addEventListener("input", (e) => {
    state.userData.name = e.target.value || "Student Pilot";
    updateProfileBadge();
  });

  document.getElementById("academicMajor").addEventListener("change", (e) => {
    state.userData.major = e.target.value;
    updateProfileBadge();
  });

  document.getElementById("studentGPA").addEventListener("change", (e) => {
    state.userData.gpa = e.target.value;
  });

  // Wizard Flow navigation handlers
  document.getElementById("btnQuizPrev").addEventListener("click", () => {
    navigateWizard(-1);
  });

  document.getElementById("btnQuizNext").addEventListener("click", () => {
    navigateWizard(1);
  });

  // View Roadmap Button on Matches panel
  document.getElementById("btnSelectActiveRoadmap").addEventListener("click", () => {
    const activeCareerId = state.userData.activeRoadmapId;
    if (activeCareerId) {
      document.getElementById("roadmapCareerSelector").value = activeCareerId;
      renderRoadmapTimeline(activeCareerId);
      navigateToSection("roadmap");
    }
  });

  // Target Career selector dropdown on Roadmap section
  document.getElementById("roadmapCareerSelector").addEventListener("change", (e) => {
    const selectedId = e.target.value;
    state.userData.activeRoadmapId = selectedId;
    saveStateToLocalStorage();
    renderRoadmapTimeline(selectedId);
  });
}

// Manage section tab routing
function navigateToSection(sectionId) {
  state.activeSection = sectionId;
  
  // Toggle Navigation Link Active Classes
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    if (link.getAttribute("data-target") === sectionId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Switch Active Section Container
  const sections = document.querySelectorAll(".content-section");
  sections.forEach(sec => {
    if (sec.getAttribute("id") === sectionId) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  renderApp();
}

// Update the user details cards
function updateProfileBadge() {
  const initials = state.userData.name
    .split(" ")
    .map(w => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "ST";
  
  document.getElementById("userAvatar").innerText = initials;
  document.getElementById("profileName").innerText = state.userData.name;
  document.getElementById("dashWelcomeName").innerText = state.userData.name;
  
  // Find readable major name
  const majorOption = document.querySelector(`#academicMajor option[value="${state.userData.major}"]`);
  const majorName = majorOption ? majorOption.text.split(" & ")[0].split(", ")[0] : "Unassigned";
  document.getElementById("profileMajor").innerText = majorName;
}

// Handle step adjustments inside quiz assessment
function navigateWizard(direction) {
  const nextStep = state.quizStep + direction;
  
  if (nextStep >= 1 && nextStep <= 4) {
    // Collect slider state updates before transitioning
    saveStateToLocalStorage();
    
    state.quizStep = nextStep;
    renderWizard();
  } else if (nextStep === 5) {
    // If completing the quiz from Step 4, trigger calculations
    calculateRecommendations();
  }
}

// Render quiz interface steps and buttons
function renderWizard() {
  // Toggle visible wizard panels
  const steps = document.querySelectorAll(".wizard-step");
  steps.forEach((step, idx) => {
    if (idx + 1 === state.quizStep) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
  });

  // Highlight step indicators
  const dots = document.querySelectorAll(".step-dot");
  dots.forEach((dot, idx) => {
    const stepNum = idx + 1;
    if (stepNum === state.quizStep) {
      dot.className = "step-dot active";
    } else if (stepNum < state.quizStep) {
      dot.className = "step-dot completed";
      dot.innerHTML = "✓";
    } else {
      dot.className = "step-dot";
      dot.innerHTML = stepNum;
    }
  });

  // Adjust Progress bar length
  const progressPercent = ((state.quizStep - 1) / 3) * 100;
  document.getElementById("wizardProgressBar").style.width = `${progressPercent}%`;

  // Disable Back on step 1
  document.getElementById("btnQuizPrev").disabled = (state.quizStep === 1);

  // Set action button labels
  const nextBtn = document.getElementById("btnQuizNext");
  if (state.quizStep === 4) {
    nextBtn.innerHTML = `<span>Generate Recommendations</span> <i data-lucide="sparkles"></i>`;
    prepareQuizSummary();
  } else {
    nextBtn.innerHTML = `<span>Next Step</span> <i data-lucide="arrow-right"></i>`;
  }
  
  lucide.createIcons();
}

// Display final confirmation details on wizard page 4
function prepareQuizSummary() {
  document.getElementById("reviewName").innerText = state.userData.name;
  
  const majorOption = document.querySelector(`#academicMajor option[value="${state.userData.major}"]`);
  document.getElementById("reviewMajor").innerText = majorOption ? majorOption.text : "N/A";
  
  // Find highest interests
  const interestsList = Object.entries(state.userData.interests)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([key]) => {
      const spec = SKILLS_LIST.interests.find(i => i.key === key);
      return spec ? spec.label.split(" / ")[0] : key;
    })
    .join(", ");
  
  // Find top competencies
  const compsList = Object.entries(state.userData.competencies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([key]) => {
      const spec = SKILLS_LIST.competencies.find(c => c.key === key);
      return spec ? spec.label.split(" & ")[0] : key;
    })
    .join(", ");

  document.getElementById("reviewInterests").innerText = interestsList || "None selected";
  document.getElementById("reviewCompetencies").innerText = compsList || "None selected";
}

// Math/AI recommendation engine scoring algorithm
function calculateRecommendations() {
  const user = state.userData;
  const results = [];
  
  CAREER_DATA.forEach(career => {
    // 1. Calculate Interest Similarity Alignment (deviation penalizes matching)
    let interestDiffTotal = 0;
    let interestCount = 0;
    for (const [key, value] of Object.entries(career.skillsWeights.interests)) {
      const userVal = user.interests[key] !== undefined ? user.interests[key] : 5;
      interestDiffTotal += Math.abs(userVal - value);
      interestCount++;
    }
    const interestSim = 1 - (interestDiffTotal / (interestCount * 10)); // Normalized 0-1
    
    // 2. Calculate Competency Alignment (penalize only if user is lower than required)
    let competencyPenaltyTotal = 0;
    let competencyCount = 0;
    for (const [key, value] of Object.entries(career.skillsWeights.competencies)) {
      const userVal = user.competencies[key] !== undefined ? user.competencies[key] : 5;
      if (userVal < value) {
        competencyPenaltyTotal += (value - userVal);
      }
      competencyCount++;
    }
    const competencySim = 1 - (competencyPenaltyTotal / (competencyCount * 10)); // Normalized 0-1
    
    // 3. Academic Match Alignment (Direct mapping matrix lookup)
    const academicMatchVal = career.skillsWeights.academics[user.major] || 2;
    const academicSim = academicMatchVal / 10; // Normalized 0-1
    
    // Weighted dot product compatibility calculation
    // Interests: 45%, Competencies: 45%, Academics: 10%
    const totalMatchScore = (interestSim * 0.45) + (competencySim * 0.45) + (academicSim * 0.10);
    const finalPercentage = Math.round(totalMatchScore * 100);
    
    results.push({
      id: career.id,
      title: career.title,
      matchPercentage: finalPercentage
    });
  });

  // Sort career choices by matching compatibility descending
  results.sort((a, b) => b.matchPercentage - a.matchPercentage);
  
  state.userData.topMatches = results;
  state.userData.isAssessmentCompleted = true;
  state.userData.activeRoadmapId = results[0].id; // Set top match as default roadmap target
  
  saveStateToLocalStorage();
  
  // Transition to recommendations dashboard
  navigateToSection("recommendations");
}

// Master view orchestrator
function renderApp() {
  updateProfileBadge();

  // If assessment is completed, unlock the rest of the dashboards
  if (state.userData.isAssessmentCompleted) {
    document.getElementById("dashProfileProgress").innerText = "100%";
    
    const topMatch = state.userData.topMatches[0];
    document.getElementById("dashTopMatch").innerText = `${topMatch.title} (${topMatch.matchPercentage}%)`;
    
    // Calculate total complete milestones
    const completedCount = getCompletedTasksCountForCareer(state.userData.activeRoadmapId);
    const totalCount = getTotalTasksCountForCareer(state.userData.activeRoadmapId);
    document.getElementById("dashMilestones").innerText = `${completedCount} / ${totalCount}`;

    // Setup active states on dashboards
    document.getElementById("recsEmptyState").style.display = "none";
    document.getElementById("recsContent").style.display = "grid";
    
    document.getElementById("roadmapEmptyState").style.display = "none";
    document.getElementById("roadmapContent").style.display = "block";
    
    document.getElementById("trendsEmptyState").style.display = "none";
    document.getElementById("trendsContent").style.display = "block";

    // Update specific panels based on the active tab
    if (state.activeSection === "dashboard") {
      renderDashboardActiveContent();
    } else if (state.activeSection === "recommendations") {
      renderRecommendationsPanel();
    } else if (state.activeSection === "roadmap") {
      renderRoadmapPanel();
    } else if (state.activeSection === "trends") {
      renderTrendsPanel();
    }
  } else {
    // Setup locked states
    document.getElementById("dashProfileProgress").innerText = "0%";
    document.getElementById("dashTopMatch").innerText = "Locked";
    document.getElementById("dashMilestones").innerText = "0 / 0";
    
    document.getElementById("recsEmptyState").style.display = "block";
    document.getElementById("recsContent").style.display = "none";
    
    document.getElementById("roadmapEmptyState").style.display = "block";
    document.getElementById("roadmapContent").style.display = "none";
    
    document.getElementById("trendsEmptyState").style.display = "block";
    document.getElementById("trendsContent").style.display = "none";
    
    // Show empty dashboard main card prompt
    document.getElementById("dashMainCard").innerHTML = `
      <div class="empty-state-view">
        <div class="empty-state-icon">
          <i data-lucide="help-circle"></i>
        </div>
        <h3 class="empty-state-title">Profile Incomplete</h3>
        <p class="empty-state-desc">You haven't completed your career and skill assessment yet. Take a quick 3-minute quiz to discover personalized roadmap matches.</p>
        <button class="btn btn-primary" onclick="navigateToSection('assessment')">
          <span>Start Assessment</span>
          <i data-lucide="arrow-right"></i>
        </button>
      </div>
    `;
    
    // Render an empty profile radar chart on dashboard
    renderDashboardRadarChart(true);
  }
  
  lucide.createIcons();
}

// Get count of checked milestones
function getCompletedTasksCountForCareer(careerId) {
  let count = 0;
  for (const key of Object.keys(state.userData.completedTasks)) {
    if (key.startsWith(`${careerId}-`) && state.userData.completedTasks[key] === true) {
      count++;
    }
  }
  return count;
}

// Get total count of milestones for a career
function getTotalTasksCountForCareer(careerId) {
  const career = CAREER_DATA.find(c => c.id === careerId);
  if (!career) return 0;
  
  let total = 0;
  career.roadmap.forEach(stage => {
    total += stage.items.length;
  });
  return total;
}

// Update dashboard content when assessment is completed
function renderDashboardActiveContent() {
  const topMatches = state.userData.topMatches.slice(0, 3);
  let matchesHTML = `<h3 style="font-family: var(--font-display); margin-bottom: 1.25rem; font-size: 1.3rem;">Top Career Matches</h3>`;
  
  matchesHTML += `<div class="career-snapshot-list">`;
  topMatches.forEach(match => {
    const career = CAREER_DATA.find(c => c.id === match.id);
    matchesHTML += `
      <div class="snapshot-item" onclick="viewCareerFromDashboard('${match.id}')" style="cursor: pointer;">
        <div class="snapshot-info">
          <span class="snapshot-name">${match.title}</span>
          <span class="snapshot-meta">${career.category}</span>
        </div>
        <div class="snapshot-match-container">
          <span class="snapshot-match-badge">${match.matchPercentage}% Compatibility</span>
          <i data-lucide="chevron-right" style="width: 16px; height: 16px; color: var(--text-muted);"></i>
        </div>
      </div>
    `;
  });
  matchesHTML += `</div>`;

  // Find next uncompleted milestone item
  const activeRoadmapId = state.userData.activeRoadmapId;
  const career = CAREER_DATA.find(c => c.id === activeRoadmapId);
  let nextMilestoneHTML = "";
  
  if (career) {
    let foundNextTask = null;
    let foundNextStageName = "";
    
    for (let sIdx = 0; sIdx < career.roadmap.length; sIdx++) {
      const stage = career.roadmap[sIdx];
      for (let tIdx = 0; tIdx < stage.items.length; tIdx++) {
        const taskKey = `${activeRoadmapId}-${sIdx}-${tIdx}`;
        if (!state.userData.completedTasks[taskKey]) {
          foundNextTask = stage.items[tIdx];
          foundNextStageName = stage.stage.split(":")[0]; // Stage 1 etc.
          break;
        }
      }
      if (foundNextTask) break;
    }

    if (foundNextTask) {
      nextMilestoneHTML = `
        <div style="margin-top: 2rem; border-top: 1px solid var(--card-border); padding-top: 1.5rem;">
          <h4 style="font-family: var(--font-display); color: var(--text-muted); font-size: 0.85rem; margin-bottom: 8px;">RECOMMENDED NEXT ROADMAP STEP (${foundNextStageName})</h4>
          <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(6, 182, 212, 0.04); border: 1px dashed var(--color-primary); padding: 12px 16px; border-radius: var(--radius-md);">
            <div>
              <p style="font-weight: 600; font-size: 0.95rem;">${foundNextTask.title}</p>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">${foundNextTask.desc}</p>
            </div>
            <button class="btn btn-secondary" onclick="navigateToSection('roadmap')" style="padding: 6px 12px; font-size: 0.8rem;">
              <span>Go to Roadmap</span>
            </button>
          </div>
        </div>
      `;
    } else {
      nextMilestoneHTML = `
        <div style="margin-top: 2rem; border-top: 1px solid var(--card-border); padding-top: 1.5rem;">
          <div style="display: flex; align-items: center; gap: 8px; color: var(--color-success);">
            <i data-lucide="check-circle" style="width: 20px; height: 20px;"></i>
            <span style="font-weight: 600; font-size: 0.95rem;">All roadmap milestones completed for this path! Awesome job.</span>
          </div>
        </div>
      `;
    }
  }

  document.getElementById("dashMainCard").innerHTML = matchesHTML + nextMilestoneHTML;
  
  // Render radar chart with user's skills
  renderDashboardRadarChart(false);
}

// Redirect click to Career detail tab
function viewCareerFromDashboard(careerId) {
  state.userData.activeRoadmapId = careerId;
  saveStateToLocalStorage();
  navigateToSection("recommendations");
  selectCareerTab(careerId);
}

// Draw Dashboard Radar Chart (either user profile values, or flat zero values)
function renderDashboardRadarChart(isEmpty) {
  const ctx = document.getElementById("dashboardRadarChart").getContext("2d");
  
  if (charts.dashboardRadar) {
    charts.dashboardRadar.destroy();
  }

  const labels = SKILLS_LIST.interests.map(i => i.label.split(" / ")[0]);
  let dataValues = [];
  
  if (isEmpty) {
    dataValues = labels.map(() => 0);
  } else {
    // Pull the interest values from state
    dataValues = SKILLS_LIST.interests.map(i => state.userData.interests[i.key] || 0);
  }

  charts.dashboardRadar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [{
        label: 'My Interest Index',
        data: dataValues,
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        borderColor: '#06b6d4',
        borderWidth: 2,
        pointBackgroundColor: '#06b6d4',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#06b6d4'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: 'rgba(255, 255, 255, 0.08)' },
          angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
          pointLabels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
          ticks: { backdropColor: 'transparent', color: '#64748b', max: 10, min: 0, stepSize: 2 }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Render matching results tab grid
function renderRecommendationsPanel() {
  const listContainer = document.getElementById("recsSidebarList");
  listContainer.innerHTML = "";
  
  // Show top matches
  state.userData.topMatches.forEach(match => {
    const btn = document.createElement("button");
    btn.className = `career-tab-btn ${match.id === state.userData.activeRoadmapId ? 'active' : ''}`;
    btn.setAttribute("data-career-id", match.id);
    
    btn.innerHTML = `
      <div>
        <div class="tab-btn-title">${match.title}</div>
        <div class="tab-btn-match">${match.matchPercentage}% Compatibility</div>
      </div>
      <i data-lucide="chevron-right" style="width: 18px; height: 18px;"></i>
    `;
    
    btn.addEventListener("click", () => {
      selectCareerTab(match.id);
    });
    
    listContainer.appendChild(btn);
  });
  
  selectCareerTab(state.userData.activeRoadmapId);
}

// Select active career card display
function selectCareerTab(careerId) {
  // Update sidebar active buttons styles
  const btns = document.querySelectorAll(".career-tab-btn");
  btns.forEach(btn => {
    if (btn.getAttribute("data-career-id") === careerId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  state.userData.activeRoadmapId = careerId;
  saveStateToLocalStorage();

  const career = CAREER_DATA.find(c => c.id === careerId);
  const matchInfo = state.userData.topMatches.find(m => m.id === careerId);
  
  if (career && matchInfo) {
    document.getElementById("recDetailsTitle").innerText = career.title;
    document.getElementById("recDetailsCategory").innerText = career.category;
    document.getElementById("recDetailsMatch").innerText = `${matchInfo.matchPercentage}% Match`;
    document.getElementById("recDetailsDesc").innerText = career.description;

    // Load dynamic technologies capsules
    const techContainer = document.getElementById("recTechCapsules");
    techContainer.innerHTML = "";
    career.trends.keyTechs.forEach(tech => {
      const capsule = document.createElement("span");
      capsule.className = "skill-capsule";
      capsule.innerText = tech;
      techContainer.appendChild(capsule);
    });

    // Load certifications
    const certsContainer = document.getElementById("recCertsList");
    certsContainer.innerHTML = "";
    career.certifications.forEach(cert => {
      const certCard = document.createElement("div");
      certCard.className = "cert-card";
      certCard.innerHTML = `
        <div>
          <div class="cert-title">${cert.name}</div>
          <div class="cert-meta">${cert.provider}</div>
        </div>
        <span class="cert-duration">${cert.duration}</span>
      `;
      certsContainer.appendChild(certCard);
    });

    // Render detailed comparison radar chart
    renderCareerMatchRadar(career);
  }
  
  lucide.createIcons();
}

// Render Comparison radar chart: User profile vs Career profile requirements
function renderCareerMatchRadar(career) {
  const ctx = document.getElementById("recRadarChart").getContext("2d");
  
  if (charts.recRadar) {
    charts.recRadar.destroy();
  }

  const keys = Object.keys(career.skillsWeights.interests);
  const labels = keys.map(k => {
    const spec = SKILLS_LIST.interests.find(i => i.key === k);
    return spec ? spec.label.split(" / ")[0] : k;
  });

  const userValues = keys.map(k => state.userData.interests[k] || 0);
  const careerRequiredValues = keys.map(k => career.skillsWeights.interests[k] || 0);

  charts.recRadar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Your Alignment',
          data: userValues,
          backgroundColor: 'rgba(6, 182, 212, 0.15)',
          borderColor: '#06b6d4',
          borderWidth: 2,
          pointBackgroundColor: '#06b6d4',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#06b6d4'
        },
        {
          label: 'Required Profile',
          data: careerRequiredValues,
          backgroundColor: 'rgba(168, 85, 247, 0.08)',
          borderColor: '#a855f7',
          borderWidth: 2,
          pointBackgroundColor: '#a855f7',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#a855f7',
          borderDash: [4, 4]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: 'rgba(255, 255, 255, 0.08)' },
          angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
          pointLabels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } },
          ticks: { backdropColor: 'transparent', color: '#64748b', max: 10, min: 0, stepSize: 2 }
        }
      },
      plugins: {
        legend: {
          display: true,
          labels: { color: '#e2e8f0', font: { family: 'Inter', size: 11 } }
        }
      }
    }
  });
}

// Render learning roadmap selector and milestones
function renderRoadmapPanel() {
  const selector = document.getElementById("roadmapCareerSelector");
  selector.innerHTML = "";
  
  // Fill selector dropdown options
  state.userData.topMatches.forEach(match => {
    const opt = document.createElement("option");
    opt.value = match.id;
    opt.text = `${match.title} (${match.matchPercentage}% Match)`;
    if (match.id === state.userData.activeRoadmapId) {
      opt.selected = true;
    }
    selector.add(opt);
  });

  renderRoadmapTimeline(state.userData.activeRoadmapId);
}

// Build timeline milestones checklist
function renderRoadmapTimeline(careerId) {
  const career = CAREER_DATA.find(c => c.id === careerId);
  const container = document.getElementById("roadmapTimelineContainer");
  container.innerHTML = "";

  if (!career) return;

  career.roadmap.forEach((stage, sIdx) => {
    const stageNode = document.createElement("div");
    stageNode.className = "roadmap-stage-node";
    
    let isStageComplete = true;

    let itemsHTML = `<div class="roadmap-items-list">`;
    stage.items.forEach((item, tIdx) => {
      const taskKey = `${careerId}-${sIdx}-${tIdx}`;
      const isChecked = state.userData.completedTasks[taskKey] === true;
      if (!isChecked) {
        isStageComplete = false;
      }

      itemsHTML += `
        <div class="roadmap-task-card ${isChecked ? 'checked' : ''}" data-task-key="${taskKey}">
          <div class="task-checkbox-container">
            <input type="checkbox" class="task-checkbox" ${isChecked ? 'checked' : ''} data-task-key="${taskKey}">
          </div>
          <div class="task-details">
            <span class="task-title">${item.title}</span>
            <span class="task-desc">${item.desc}</span>
          </div>
        </div>
      `;
    });
    itemsHTML += `</div>`;

    if (isStageComplete) {
      stageNode.classList.add("completed");
    }

    stageNode.innerHTML = `
      <div class="stage-bullet">
        ${isStageComplete ? '<i data-lucide="check" style="width: 14px; height: 14px;"></i>' : '<i data-lucide="circle" style="width: 10px; height: 10px; color: var(--color-primary);"></i>'}
      </div>
      <h3 class="stage-title">${stage.stage}</h3>
      <p class="stage-desc">${stage.description}</p>
      ${itemsHTML}
    `;

    // Add checkbox event handlers
    const checks = stageNode.querySelectorAll(".task-checkbox");
    checks.forEach(check => {
      check.addEventListener("change", (e) => {
        const key = e.target.getAttribute("data-task-key");
        const card = container.querySelector(`.roadmap-task-card[data-task-key="${key}"]`);
        
        if (e.target.checked) {
          state.userData.completedTasks[key] = true;
          card.classList.add("checked");
        } else {
          state.userData.completedTasks[key] = false;
          card.classList.remove("checked");
        }
        
        saveStateToLocalStorage();
        // Re-render only timeline states and metrics to preserve scroll position
        updateRoadmapMetrics(careerId);
      });
    });

    container.appendChild(stageNode);
  });

  updateRoadmapMetrics(careerId);
  lucide.createIcons();
}

// Calculate percentages of checked checkboxes
function updateRoadmapMetrics(careerId) {
  const completed = getCompletedTasksCountForCareer(careerId);
  const total = getTotalTasksCountForCareer(careerId);
  
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  document.getElementById("roadmapProgressBarInner").style.width = `${percentage}%`;
  document.getElementById("roadmapProgressText").innerText = `${percentage}%`;
  
  // Re-eval dashboard badge count
  document.getElementById("dashMilestones").innerText = `${completed} / ${total}`;
  
  // Adjust stage node icons without full refresh to avoid scroll jump
  const stageNodes = document.querySelectorAll(".roadmap-stage-node");
  const career = CAREER_DATA.find(c => c.id === careerId);
  
  if (career) {
    stageNodes.forEach((node, sIdx) => {
      const stage = career.roadmap[sIdx];
      let isStageComplete = true;
      
      stage.items.forEach((item, tIdx) => {
        const taskKey = `${careerId}-${sIdx}-${tIdx}`;
        if (state.userData.completedTasks[taskKey] !== true) {
          isStageComplete = false;
        }
      });
      
      const bullet = node.querySelector(".stage-bullet");
      if (isStageComplete) {
        node.classList.add("completed");
        bullet.innerHTML = '<i data-lucide="check" style="width: 14px; height: 14px;"></i>';
      } else {
        node.classList.remove("completed");
        bullet.innerHTML = '<i data-lucide="circle" style="width: 10px; height: 10px; color: var(--color-primary);"></i>';
      }
    });
    lucide.createIcons();
  }
}

// Render Trends details
function renderTrendsPanel() {
  const activeCareerId = state.userData.activeRoadmapId;
  const career = CAREER_DATA.find(c => c.id === activeCareerId);
  
  if (career) {
    document.getElementById("trendActiveTitle").innerText = career.title;
    const isINR = career.trends.currency === "INR";
    const currencySymbol = isINR ? "₹" : "$";
    const locale = isINR ? "en-IN" : "en-US";
    document.getElementById("trendAvgSalary").innerText = `${currencySymbol}${career.trends.avgSalary.toLocaleString(locale)}`;
    document.getElementById("trendGrowth").innerText = `+${career.trends.growth}%`;

    // Tech skills badges
    const skillsList = document.getElementById("trendActiveSkills");
    skillsList.innerHTML = "";
    career.trends.keyTechs.forEach(tech => {
      const tag = document.createElement("span");
      tag.className = "skill-capsule";
      tag.innerText = tech;
      skillsList.appendChild(tag);
    });

    // Top employers
    const employersList = document.getElementById("trendEmployersList");
    employersList.innerHTML = "";
    career.trends.topEmployers.forEach((emp, index) => {
      const div = document.createElement("div");
      div.className = "employer-item";
      div.innerHTML = `
        <div class="employer-rank">${index + 1}</div>
        <div class="employer-name">${emp}</div>
      `;
      employersList.appendChild(div);
    });

    // Build trend charts
    renderTrendCharts(career);
  }
}

// Chart.js visualizations for salary and hiring demand projections
function renderTrendCharts(activeCareer) {
  // Destruct previous charts
  if (charts.trendSalary) charts.trendSalary.destroy();
  if (charts.trendDemand) charts.trendDemand.destroy();

  // Create Salary Bar Chart comparing top matching fields
  const USD_TO_INR = 83;
  const activeCurrency = activeCareer.trends.currency || 'USD';
  const activeCurrencySymbol = activeCurrency === 'INR' ? '₹' : '$';
  const activeLocale = activeCurrency === 'INR' ? 'en-IN' : 'en-US';

  const salaryCtx = document.getElementById("trendSalaryChart").getContext("2d");
  const topMatches = state.userData.topMatches.slice(0, 4);
  const salaryLabels = topMatches.map(m => m.title.split(" & ")[0].split(" Developer")[0].split(" Analyst")[0].split(" Architect")[0]);
  const salaryData = topMatches.map(m => {
    const c = CAREER_DATA.find(x => x.id === m.id);
    if (!c) return 0;
    const salary = c.trends.avgSalary;
    const cCurrency = c.trends.currency || 'USD';
    if (cCurrency === activeCurrency) {
      return salary;
    } else if (cCurrency === 'USD' && activeCurrency === 'INR') {
      return Math.round(salary * USD_TO_INR);
    } else if (cCurrency === 'INR' && activeCurrency === 'USD') {
      return Math.round(salary / USD_TO_INR);
    }
    return salary;
  });

  charts.trendSalary = new Chart(salaryCtx, {
    type: 'bar',
    data: {
      labels: salaryLabels,
      datasets: [{
        label: `Median Salary (${activeCurrencySymbol})`,
        data: salaryData,
        backgroundColor: [
          'rgba(6, 182, 212, 0.4)',
          'rgba(168, 85, 247, 0.4)',
          'rgba(16, 185, 129, 0.4)',
          'rgba(245, 158, 11, 0.4)'
        ],
        borderColor: [
          '#06b6d4',
          '#a855f7',
          '#10b981',
          '#f59e0b'
        ],
        borderWidth: 1.5,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
        y: { 
          grid: { color: 'rgba(255, 255, 255, 0.05)' }, 
          ticks: { 
            color: '#94a3b8', 
            font: { family: 'Inter', size: 10 },
            callback: function(value) {
              return activeCurrencySymbol + value.toLocaleString(activeLocale);
            }
          } 
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              let val = context.raw || 0;
              return ` ${activeCurrencySymbol}${val.toLocaleString(activeLocale)}`;
            }
          }
        }
      }
    }
  });

  // Create Demand Projection Line Chart
  const demandCtx = document.getElementById("trendDemandChart").getContext("2d");
  
  // Create a projection over years: 2026 to 2030 based on YoY Growth
  const years = ['2026', '2027', '2028', '2029', '2030'];
  const startDemand = activeCareer.trends.demandIndex;
  const growthFactor = 1 + (activeCareer.trends.growth / 200); // Scaled multiplier
  
  const projectedDemand = [startDemand];
  for (let i = 1; i < 5; i++) {
    projectedDemand.push(Math.round(projectedDemand[i-1] * growthFactor));
  }

  charts.trendDemand = new Chart(demandCtx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        label: `${activeCareer.title} Demand Index`,
        data: projectedDemand,
        backgroundColor: 'rgba(6, 182, 212, 0.05)',
        borderColor: '#06b6d4',
        borderWidth: 2,
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#06b6d4',
        pointHoverBackgroundColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } },
        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } } }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}
