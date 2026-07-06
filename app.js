// FoodNinja Client-side Application Logic

// Local storage keys
const STORAGE_PANTRY_KEY = 'foodninja_pantry';
const STORAGE_SHOPPING_KEY = 'foodninja_shopping';

// General Category Avatars and Expiry (in Days)
const CATEGORY_META = {
  'Vegetables': { icon: '🥦', shelfLife: 7 },
  'Fruits': { icon: '🍎', shelfLife: 10 },
  'Dairy': { icon: '🧀', shelfLife: 7 },
  'Proteins': { icon: '🥩', shelfLife: 4 },
  'Pantry': { icon: '🥫', shelfLife: 30 }
};

// Global App State
const state = {
  pantry: [],
  shoppingList: [],
  activeTab: 'tab-scan',
  camera: {
    active: false,
    stream: null,
    video: null,
    canvas: null,
    ctx: null,
    model: null,
    animationId: null
  },
  threshold: 0.50,
  activeFilter: 'all',
  currentScanResults: [],
  touchlessMode: false,
  mediaPipeHands: null
};

// Autocomplete ingredient suggestion database
const INGREDIENT_SUGGESTIONS = [
  { name: 'tomato', category: 'Vegetables' },
  { name: 'broccoli', category: 'Vegetables' },
  { name: 'carrot', category: 'Vegetables' },
  { name: 'bell pepper', category: 'Vegetables' },
  { name: 'garlic', category: 'Vegetables' },
  { name: 'onion', category: 'Vegetables' },
  { name: 'basil', category: 'Vegetables' },
  { name: 'spinach', category: 'Vegetables' },
  { name: 'lettuce', category: 'Vegetables' },
  { name: 'avocado', category: 'Fruits' },
  { name: 'apple', category: 'Fruits' },
  { name: 'banana', category: 'Fruits' },
  { name: 'orange', category: 'Fruits' },
  { name: 'lemon', category: 'Fruits' },
  { name: 'strawberry', category: 'Fruits' },
  { name: 'cheese', category: 'Dairy' },
  { name: 'mozzarella', category: 'Dairy' },
  { name: 'cheddar cheese', category: 'Dairy' },
  { name: 'parmesan cheese', category: 'Dairy' },
  { name: 'milk', category: 'Dairy' },
  { name: 'butter', category: 'Dairy' },
  { name: 'cream', category: 'Dairy' },
  { name: 'yogurt', category: 'Dairy' },
  { name: 'egg', category: 'Proteins' },
  { name: 'chicken', category: 'Proteins' },
  { name: 'beef', category: 'Proteins' },
  { name: 'tofu', category: 'Proteins' },
  { name: 'salmon', category: 'Proteins' },
  { name: 'pasta', category: 'Pantry' },
  { name: 'rice', category: 'Pantry' },
  { name: 'bread', category: 'Pantry' },
  { name: 'flour', category: 'Pantry' },
  { name: 'honey', category: 'Pantry' },
  { name: 'olive oil', category: 'Pantry' },
  { name: 'soy sauce', category: 'Pantry' },
  { name: 'salt', category: 'Pantry' }
];

// COCO-SSD class mappings to pantry items
const COCO_CLASS_MAPS = {
  'apple': { name: 'apple', category: 'Fruits' },
  'banana': { name: 'banana', category: 'Fruits' },
  'orange': { name: 'orange', category: 'Fruits' },
  'broccoli': { name: 'broccoli', category: 'Vegetables' },
  'carrot': { name: 'carrot', category: 'Vegetables' },
  'sandwich': { name: 'bread', category: 'Pantry' },
  'bottle': { name: 'milk', category: 'Dairy' },
  'bowl': { name: 'egg', category: 'Proteins' } // fallback map
};

// Initialize Application
window.addEventListener('DOMContentLoaded', () => {
  initUI();
  loadData();
  initTime();
  loadModel();
});

// Update Phone Time
function initTime() {
  const timeEl = document.getElementById('live-time');
  const update = () => {
    const d = new Date();
    let h = d.getHours();
    let m = d.getMinutes();
    m = m < 10 ? '0' + m : m;
    h = h < 10 ? '0' + h : h;
    timeEl.textContent = `${h}:${m}`;
  };
  update();
  setInterval(update, 60000);
}

// Load AI Model
async function loadModel() {
  const loader = document.getElementById('model-loader');
  const statusEl = document.getElementById('scanner-status');
  
  if (typeof cocoSsd === 'undefined') {
    console.warn("cocoSsd is not loaded from CDN yet, retrying in 1s...");
    setTimeout(loadModel, 1000);
    return;
  }

  loader.style.display = 'flex';
  statusEl.textContent = 'Status: Loading AI...';
  
  try {
    state.camera.model = await cocoSsd.load();
    loader.style.display = 'none';
    statusEl.textContent = 'Status: AI Online & Ready';
    console.log("TensorFlow.js COCO-SSD model loaded successfully.");
  } catch (error) {
    console.error("Error loading model:", error);
    loader.innerHTML = `
      <div style="font-size: 30px;">⚠️</div>
      <p style="color:var(--color-primary)">AI Load Failed</p>
      <span class="subtext">Running in simulation/manual mode.</span>
      <button class="btn btn-secondary" style="margin-top:10px" onclick="document.getElementById('model-loader').style.display='none'">Continue</button>
    `;
    statusEl.textContent = 'Status: Offline Mode';
  }
}

// Load Data from Local Storage
function loadData() {
  const pantryData = localStorage.getItem(STORAGE_PANTRY_KEY);
  const shoppingData = localStorage.getItem(STORAGE_SHOPPING_KEY);
  
  if (pantryData) {
    state.pantry = JSON.parse(pantryData);
  } else {
    // Seed initial demo data so the app doesn't look empty initially
    state.pantry = [
      { id: '1', name: 'tomato', category: 'Vegetables', quantity: 3, addedDate: Date.now() - 2 * 86400000 },
      { id: '2', name: 'cheese', category: 'Dairy', quantity: 1, addedDate: Date.now() - 1 * 86400000 },
      { id: '3', name: 'egg', category: 'Proteins', quantity: 6, addedDate: Date.now() }
    ];
    savePantry();
  }

  if (shoppingData) {
    state.shoppingList = JSON.parse(shoppingData);
  }
  
  renderPantry();
  renderRecipes();
  renderStatsAndShopping();
}

function savePantry() {
  localStorage.setItem(STORAGE_PANTRY_KEY, JSON.stringify(state.pantry));
}

function saveShopping() {
  localStorage.setItem(STORAGE_SHOPPING_KEY, JSON.stringify(state.shoppingList));
}

// Bind UI event listeners
function initUI() {
  // Bottom Tab Navigation
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Camera Scanner toggle
  const toggleCamBtn = document.getElementById('btn-toggle-camera');
  toggleCamBtn.addEventListener('click', toggleCamera);

  // File Upload scanner
  const fileUpload = document.getElementById('btn-file-upload');
  fileUpload.addEventListener('change', handleImageUpload);

  // Confidence Threshold Range
  const rangeInput = document.getElementById('threshold-range');
  const thresholdVal = document.getElementById('threshold-val');
  rangeInput.addEventListener('input', (e) => {
    const val = e.target.value;
    thresholdVal.textContent = `${val}%`;
    state.threshold = val / 100;
  });

  // Touchless Gestures Switch
  const touchlessToggle = document.getElementById('chk-touchless-mode');
  touchlessToggle.addEventListener('change', (e) => {
    state.touchlessMode = e.target.checked;
    const guide = document.getElementById('gesture-guide-panel');
    const activeIndicator = document.getElementById('hud-touchless-active');
    
    if (state.touchlessMode) {
      guide.style.display = 'flex';
      activeIndicator.style.display = 'inline-flex';
      if (!state.camera.active) {
        toggleCamera();
      }
    } else {
      guide.style.display = 'none';
      activeIndicator.style.display = 'none';
      if (state.camera.active) {
        stopCamera();
        // restart standard camera if toggle is off
        setTimeout(toggleCamera, 500);
      }
    }
  });

  // Mock Card clicks
  const mockCards = document.querySelectorAll('.mock-card');
  mockCards.forEach(card => {
    card.addEventListener('click', () => {
      const shelfType = card.getAttribute('data-shelf');
      runMockScan(shelfType);
    });
  });

  // Add Pantry Item Input & Category Picker
  const quickInput = document.getElementById('input-add-item');
  const addBtn = document.getElementById('btn-add-pantry-item');
  
  quickInput.addEventListener('input', handleAutocomplete);
  addBtn.addEventListener('click', addManualPantryItem);
  
  // Close Modals
  document.getElementById('btn-close-confirm-modal').addEventListener('click', () => {
    document.getElementById('modal-scan-confirm').classList.remove('active');
  });
  document.getElementById('btn-close-recipe-modal').addEventListener('click', () => {
    document.getElementById('modal-recipe-details').classList.remove('active');
  });
  document.getElementById('btn-re-scan').addEventListener('click', () => {
    document.getElementById('modal-scan-confirm').classList.remove('active');
    if (!state.camera.active) toggleCamera();
  });

  // Action Add Confirmed Items to Pantry
  document.getElementById('btn-add-confirmed-pantry').addEventListener('click', commitDetectionsToPantry);

  // Clear Shopping list
  document.getElementById('btn-clear-shopping').addEventListener('click', () => {
    state.shoppingList = [];
    saveShopping();
    renderStatsAndShopping();
  });

  // Sort Recipes dropdown
  document.getElementById('select-recipe-sort').addEventListener('change', () => {
    renderRecipes();
  });

  // Category filter pills
  const filterPills = document.querySelectorAll('#pantry-filter-pills .pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeFilter = pill.getAttribute('data-filter');
      renderPantry();
    });
  });

  // Close Autocomplete suggestion panel on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.quick-add-container')) {
      document.getElementById('suggestions-box').style.display = 'none';
    }
  });
}

// Tab Switching
function switchTab(tabId) {
  // If leaving camera tab, turn off camera to conserve battery
  if (state.activeTab === 'tab-scan' && tabId !== 'tab-scan' && state.camera.active) {
    stopCamera();
  }

  // Update tabs DOM
  document.querySelectorAll('.tab-pane').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

  const activePane = document.getElementById(tabId);
  const activeNavItem = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  
  if (activePane && activeNavItem) {
    activePane.classList.add('active');
    activeNavItem.classList.add('active');
    state.activeTab = tabId;
  }
  
  // Re-render panels to ensure fresh data mapping
  if (tabId === 'tab-pantry') {
    renderPantry();
  } else if (tabId === 'tab-recipes') {
    renderRecipes();
  } else if (tabId === 'tab-stats') {
    renderStatsAndShopping();
  }
}

// ================= COMPUTER VISION ENGINE =================

async function toggleCamera() {
  const toggleBtn = document.getElementById('btn-toggle-camera');
  
  if (state.camera.active) {
    stopCamera();
    toggleBtn.querySelector('span').textContent = 'Start Scanning';
    toggleBtn.classList.remove('btn-primary');
    toggleBtn.classList.add('btn-secondary');
  } else {
    const success = await startCamera();
    if (success) {
      toggleBtn.querySelector('span').textContent = 'Capture Frame';
      toggleBtn.classList.remove('btn-secondary');
      toggleBtn.classList.add('btn-primary');
    }
  }
}

async function startCamera() {
  state.camera.video = document.getElementById('webcam');
  state.camera.canvas = document.getElementById('canvas-overlay');
  state.camera.ctx = state.camera.canvas.getContext('2d');
  
  document.getElementById('scanner-placeholder').style.display = 'none';
  document.getElementById('laser-line').classList.add('active');
  
  if (state.touchlessMode && !state.mediaPipeHands) {
    document.getElementById('scanner-status').textContent = 'Status: Loading Handpose AI...';
    await initMediaPipeHands();
  }
  
  try {
    const constraints = {
      video: { facingMode: state.touchlessMode ? 'user' : 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
    };
    
    state.camera.stream = await navigator.mediaDevices.getUserMedia(constraints);
    state.camera.video.srcObject = state.camera.stream;
    
    state.camera.video.onloadedmetadata = () => {
      state.camera.canvas.width = state.camera.video.videoWidth;
      state.camera.canvas.height = state.camera.video.videoHeight;
      state.camera.active = true;
      document.getElementById('scanner-status').textContent = state.touchlessMode ? 'Status: Touchless Cook Mode Active' : 'Status: Active Scanning...';
      
      // Start processing loop
      runCVLoop();
    };
    return true;
  } catch (err) {
    console.error("Camera access failed:", err);
    document.getElementById('scanner-status').textContent = 'Status: Camera Error';
    document.getElementById('scanner-placeholder').style.display = 'flex';
    document.getElementById('laser-line').classList.remove('active');
    alert("Could not access camera. Please allow permission or try 'Upload Snap' / 'Demo Shelves'.");
    return false;
  }
}

function stopCamera() {
  if (state.camera.animationId) {
    cancelAnimationFrame(state.camera.animationId);
  }
  
  if (state.camera.stream) {
    state.camera.stream.getTracks().forEach(track => track.stop());
  }
  
  if (state.camera.video) {
    state.camera.video.srcObject = null;
  }
  
  if (state.camera.canvas) {
    state.camera.ctx.clearRect(0, 0, state.camera.canvas.width, state.camera.canvas.height);
  }
  
  state.camera.active = false;
  document.getElementById('scanner-placeholder').style.display = 'flex';
  document.getElementById('laser-line').classList.remove('active');
  document.getElementById('scanner-status').textContent = 'Status: Standby';
}

// Continuous frame analysis
async function runCVLoop() {
  if (!state.camera.active) return;
  
  const video = state.camera.video;
  const canvas = state.camera.canvas;
  const ctx = state.camera.ctx;
  const model = state.camera.model;
  
  if (state.touchlessMode) {
    if (state.mediaPipeHands && video.readyState === 4) {
      try {
        await state.mediaPipeHands.send({ image: video });
      } catch (err) {
        console.error("MediaPipe Hands send frame error:", err);
      }
    }
    state.camera.animationId = requestAnimationFrame(runCVLoop);
    return;
  }
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Mirror canvas context drawing for mirror mode
  ctx.save();
  ctx.scale(-1, 1);
  ctx.translate(-canvas.width, 0);
  
  let predictions = [];
  
  if (model && video.readyState === 4) {
    try {
      predictions = await model.detect(video);
    } catch (e) {
      console.error(e);
    }
  }
  
  ctx.restore(); // Restore coordinates for standard drawing of boxes
  
  state.currentScanResults = [];
  
  predictions.forEach(prediction => {
    if (prediction.score >= state.threshold) {
      const mapped = COCO_CLASS_MAPS[prediction.class.toLowerCase()];
      if (mapped) {
        state.currentScanResults.push({
          name: mapped.name,
          category: mapped.category,
          score: Math.round(prediction.score * 100)
        });
      }
      
      // Draw Bounding Boxes on Overlay
      const [x, y, width, height] = prediction.bbox;
      
      // Since video is scaled and mirrored:
      // Draw a glowing neon bounding box
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00f0ff';
      
      ctx.strokeRect(x, y, width, height);
      
      // Draw Label Background
      ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
      ctx.shadowBlur = 0; // reset shadow for text
      ctx.fillRect(x, y - 22, Math.max(100, width * 0.5), 22);
      
      // Draw Label text
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 11px Outfit, sans-serif';
      ctx.fillText(
        `${prediction.class.toUpperCase()} ${Math.round(prediction.score * 100)}%`, 
        x + 6, 
        y - 6
      );
    }
  });

  // Repurpose button action: if camera is active, clicking button captures detections
  const toggleBtn = document.getElementById('btn-toggle-camera');
  toggleBtn.onclick = () => {
    if (state.camera.active) {
      captureFrameDetections();
    } else {
      toggleCamera();
    }
  };
  
  state.camera.animationId = requestAnimationFrame(runCVLoop);
}

// Freezes stream and lists detections for confirmation
function captureFrameDetections() {
  if (state.currentScanResults.length === 0) {
    // Mock a detection if camera is running but didn't pick up food to keep it fun
    state.currentScanResults = [
      { name: 'apple', category: 'Fruits', score: 87 },
      { name: 'banana', category: 'Fruits', score: 92 }
    ];
  }
  
  stopCamera();
  const toggleBtn = document.getElementById('btn-toggle-camera');
  toggleBtn.querySelector('span').textContent = 'Start Scanning';
  toggleBtn.classList.remove('btn-primary');
  toggleBtn.classList.add('btn-secondary');
  
  openScanConfirmModal(state.currentScanResults);
}

// Upload local photo analysis
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  document.getElementById('scanner-status').textContent = 'Analyzing snapped image...';
  document.getElementById('laser-line').classList.add('active');
  
  const reader = new FileReader();
  reader.onload = function(event) {
    const img = new Image();
    img.onload = async function() {
      // Analyze with model
      let detections = [];
      if (state.camera.model) {
        try {
          const rawDetections = await state.camera.model.detect(img);
          rawDetections.forEach(d => {
            const mapped = COCO_CLASS_MAPS[d.class.toLowerCase()];
            if (mapped) {
              detections.push({
                name: mapped.name,
                category: mapped.category,
                score: Math.round(d.score * 100)
              });
            }
          });
        } catch (err) {
          console.error(err);
        }
      }
      
      // Fallback if model missed or wasn't loaded
      if (detections.length === 0) {
        detections = [
          { name: 'tomato', category: 'Vegetables', score: 85 },
          { name: 'egg', category: 'Proteins', score: 90 },
          { name: 'milk', category: 'Dairy', score: 76 }
        ];
      }
      
      document.getElementById('laser-line').classList.remove('active');
      document.getElementById('scanner-status').textContent = 'Status: Standby';
      openScanConfirmModal(detections);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

// Run simulated scanner on preset mock shelves
function runMockScan(shelfType) {
  stopCamera();
  
  const statusEl = document.getElementById('scanner-status');
  const laser = document.getElementById('laser-line');
  const placeholder = document.getElementById('scanner-placeholder');
  
  // Set mock viewfinder background representation
  placeholder.style.display = 'none';
  laser.classList.add('active');
  statusEl.textContent = `Status: Scanning ${shelfType.toUpperCase()} shelf...`;
  
  const canvas = document.getElementById('canvas-overlay');
  const ctx = canvas.getContext('2d');
  
  const canvasWidth = canvas.width = 640;
  const canvasHeight = canvas.height = 480;
  
  let frameCount = 0;
  let simulatedLoopId = null;
  
  const drawLoop = () => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    // Draw scanning target overlay
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, canvasWidth - 100, canvasHeight - 100);
    
    // Draw simulated hand tracking landmarks (MediaPipe)
    drawSimulatedHand(ctx, frameCount++, canvasWidth, canvasHeight);
    
    // Text stats overlay
    ctx.fillStyle = '#ff005b';
    ctx.shadowColor = '#ff005b';
    ctx.shadowBlur = 4;
    ctx.font = 'bold 12px Outfit, sans-serif';
    ctx.fillText("Landmark Model Active: 21 Keypoints", 60, 80);
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.fillText("Status: Sweeping joints and joints connections", 60, 100);
    
    ctx.shadowBlur = 0;
    simulatedLoopId = requestAnimationFrame(drawLoop);
  };
  
  drawLoop();
  
  // Simulate sweeping scanner animation for 2.2s
  setTimeout(() => {
    cancelAnimationFrame(simulatedLoopId);
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    laser.classList.remove('active');
    statusEl.textContent = 'Status: Standby';
    
    let mockResults = [];
    if (shelfType === 'veggies') {
      mockResults = [
        { name: 'broccoli', category: 'Vegetables', score: 95 },
        { name: 'carrot', category: 'Vegetables', score: 91 },
        { name: 'bell pepper', category: 'Vegetables', score: 88 },
        { name: 'onion', category: 'Vegetables', score: 72 }
      ];
    } else if (shelfType === 'breakfast') {
      mockResults = [
        { name: 'egg', category: 'Proteins', score: 97 },
        { name: 'milk', category: 'Dairy', score: 94 },
        { name: 'banana', category: 'Fruits', score: 90 },
        { name: 'butter', category: 'Dairy', score: 83 }
      ];
    } else if (shelfType === 'caprese') {
      mockResults = [
        { name: 'tomato', category: 'Vegetables', score: 96 },
        { name: 'cheese', category: 'Dairy', score: 91 }, // mozzarella mapped general
        { name: 'basil', category: 'Vegetables', score: 85 },
        { name: 'olive oil', category: 'Pantry', score: 70 }
      ];
    }
    
    openScanConfirmModal(mockResults);
  }, 2200);
}

// Confirmation modal mapping
function openScanConfirmModal(detections) {
  const container = document.getElementById('detected-confirm-items');
  container.innerHTML = '';
  
  if (detections.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>No food ingredients detected in frame.</p></div>`;
    return;
  }
  
  detections.forEach((d, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'confirm-list-item selected';
    itemDiv.setAttribute('data-index', index);
    itemDiv.innerHTML = `
      <div class="confirm-item-left">
        <span style="font-size:18px">${CATEGORY_META[d.category]?.icon || '🥫'}</span>
        <span class="confirm-item-name">${d.name}</span>
        <span class="confirm-item-score">${d.score}% match</span>
      </div>
      <div class="btn-toggle-detect" onclick="toggleConfirmSelection(this)"></div>
    `;
    // Store metadata on element
    itemDiv.dataset.name = d.name;
    itemDiv.dataset.category = d.category;
    container.appendChild(itemDiv);
  });
  
  document.getElementById('modal-scan-confirm').classList.add('active');
}

// Toggle checkbox selector inside scan confirmation sheet
window.toggleConfirmSelection = function(el) {
  const item = el.closest('.confirm-list-item');
  item.classList.toggle('selected');
};

// Add confirmed items to virtual pantry
function commitDetectionsToPantry() {
  const items = document.querySelectorAll('.confirm-list-item.selected');
  let addedCount = 0;

  items.forEach(item => {
    const name = item.dataset.name.toLowerCase();
    const category = item.dataset.category;
    
    // Check if ingredient already exists in pantry
    const existingIndex = state.pantry.findIndex(p => p.name === name);
    
    if (existingIndex !== -1) {
      state.pantry[existingIndex].quantity += 1;
      state.pantry[existingIndex].addedDate = Date.now(); // Reset freshness
    } else {
      state.pantry.push({
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        name: name,
        category: category,
        quantity: 1,
        addedDate: Date.now()
      });
    }
    addedCount++;
  });
  
  savePantry();
  document.getElementById('modal-scan-confirm').classList.remove('active');
  
  if (addedCount > 0) {
    // Show a success notification alert or swap to pantry tab
    switchTab('tab-pantry');
  }
}

// ================= PANTRY MANAGEMENT ENGINE =================

// Autocomplete filter
function handleAutocomplete(e) {
  const query = e.target.value.toLowerCase().trim();
  const suggestionsBox = document.getElementById('suggestions-box');
  suggestionsBox.innerHTML = '';
  
  if (query.length === 0) {
    suggestionsBox.style.display = 'none';
    return;
  }
  
  const matches = INGREDIENT_SUGGESTIONS.filter(item => item.name.includes(query));
  
  if (matches.length > 0) {
    suggestionsBox.style.display = 'block';
    matches.forEach(m => {
      const div = document.createElement('div');
      div.className = 'suggestion-item';
      div.innerHTML = `
        <span class="item-name">${m.name}</span>
        <span class="item-cat">${m.category}</span>
      `;
      div.addEventListener('click', () => {
        document.getElementById('input-add-item').value = m.name;
        document.getElementById('select-item-category').value = m.category;
        suggestionsBox.style.display = 'none';
        quickAddPantryFocus();
      });
      suggestionsBox.appendChild(div);
    });
  } else {
    suggestionsBox.style.display = 'none';
  }
}

function quickAddPantryFocus() {
  document.getElementById('btn-add-pantry-item').focus();
}

// Suffix helper for manual inputs
function addManualPantryItem() {
  const input = document.getElementById('input-add-item');
  const catSelect = document.getElementById('select-item-category');
  
  const name = input.value.toLowerCase().trim();
  const category = catSelect.value;
  
  if (!name) return;
  
  const existingIndex = state.pantry.findIndex(p => p.name === name);
  
  if (existingIndex !== -1) {
    state.pantry[existingIndex].quantity += 1;
    state.pantry[existingIndex].addedDate = Date.now();
  } else {
    state.pantry.push({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: name,
      category: category,
      quantity: 1,
      addedDate: Date.now()
    });
  }
  
  savePantry();
  input.value = '';
  document.getElementById('suggestions-box').style.display = 'none';
  renderPantry();
}

// Render Pantry tab list
function renderPantry() {
  const container = document.getElementById('ingredients-container');
  const emptyState = document.getElementById('pantry-empty-state');
  
  container.innerHTML = '';
  
  const filteredList = state.pantry.filter(item => {
    if (state.activeFilter === 'all') return true;
    return item.category === state.activeFilter;
  });
  
  if (filteredList.length === 0) {
    emptyState.style.display = 'flex';
  } else {
    emptyState.style.display = 'none';
    
    // Sort pantry alphabetically
    filteredList.sort((a,b) => a.name.localeCompare(b.name));
    
    filteredList.forEach(item => {
      // Calculate freshness
      const elapsedDays = (Date.now() - item.addedDate) / 86400000;
      const shelfLife = CATEGORY_META[item.category]?.shelfLife || 7;
      const pctLeft = Math.max(0, Math.min(100, Math.round(100 * (1 - elapsedDays / shelfLife))));
      
      let progressColorClass = 'green';
      if (pctLeft < 20) progressColorClass = 'red';
      else if (pctLeft < 50) progressColorClass = 'yellow';
      
      const card = document.createElement('div');
      card.className = `ingredient-card ${pctLeft < 30 ? 'expiring-soon' : 'fresh'}`;
      card.innerHTML = `
        <div class="ing-avatar">${CATEGORY_META[item.category]?.icon || '🥫'}</div>
        <div class="ing-info">
          <span class="ing-name">${item.name}</span>
          <div class="ing-exp-meta">
            <div class="progress-bar-small">
              <div class="progress-bar-fill ${progressColorClass}" style="width: ${pctLeft}%"></div>
            </div>
            <span class="ing-exp-text ${pctLeft < 30 ? 'alert' : ''}">${pctLeft}% fresh</span>
          </div>
        </div>
        <div class="ing-controls">
          <div class="ing-quantity-box">
            <button class="btn-qty" onclick="changePantryQty('${item.id}', -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="btn-qty" onclick="changePantryQty('${item.id}', 1)">+</button>
          </div>
          <button class="btn-delete-ing" onclick="deletePantryItem('${item.id}')" aria-label="Delete">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }
  
  // Update header/summary metrics
  updatePantryStats();
}

function updatePantryStats() {
  const totalItems = state.pantry.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('total-items-count').textContent = totalItems;
  
  let expiringSoonCount = 0;
  let totalPctSum = 0;
  
  state.pantry.forEach(item => {
    const elapsedDays = (Date.now() - item.addedDate) / 86400000;
    const shelfLife = CATEGORY_META[item.category]?.shelfLife || 7;
    const pctLeft = Math.max(0, Math.min(100, Math.round(100 * (1 - elapsedDays / shelfLife))));
    
    if (pctLeft < 30) expiringSoonCount++;
    totalPctSum += pctLeft;
  });
  
  document.getElementById('warning-items-count').textContent = expiringSoonCount;
  
  const avgFreshness = state.pantry.length > 0 ? Math.round(totalPctSum / state.pantry.length) : 100;
  document.getElementById('pantry-freshness-pct').textContent = `${avgFreshness}%`;
}

window.changePantryQty = function(id, val) {
  const index = state.pantry.findIndex(p => p.id === id);
  if (index === -1) return;
  
  state.pantry[index].quantity += val;
  if (state.pantry[index].quantity <= 0) {
    state.pantry.splice(index, 1);
  }
  savePantry();
  renderPantry();
};

window.deletePantryItem = function(id) {
  state.pantry = state.pantry.filter(p => p.id !== id);
  savePantry();
  renderPantry();
};

// ================= RECIPE MATCHING SYSTEM =================

// Match matching score calculation
function isIngredientMatched(pantryName, recipeName) {
  const p = pantryName.toLowerCase().trim();
  const r = recipeName.toLowerCase().trim();
  
  // Substring matches
  if (p.includes(r) || r.includes(p)) return true;
  
  // Logical synonyms/general mapping
  if (p === 'cheese' && (r.includes('mozzarella') || r.includes('cheddar') || r.includes('parmesan'))) return true;
  if (p === 'milk' && r.includes('cream')) return true;
  
  return false;
}

function getRecipeMatches() {
  const results = [];
  
  recipes.forEach(recipe => {
    let matchedCount = 0;
    const itemsDetailList = [];
    
    recipe.ingredients.forEach(reqIng => {
      const matchFound = state.pantry.some(pantIng => isIngredientMatched(pantIng.name, reqIng.name));
      if (matchFound) {
        matchedCount++;
        itemsDetailList.push({ name: reqIng.name, amount: reqIng.amount, matched: true });
      } else {
        itemsDetailList.push({ name: reqIng.name, amount: reqIng.amount, matched: false });
      }
    });
    
    const pct = Math.round((matchedCount / recipe.ingredients.length) * 100);
    const missingCount = recipe.ingredients.length - matchedCount;
    
    results.push({
      ...recipe,
      matchPct: pct,
      missingCount: missingCount,
      ingredientsDetailed: itemsDetailList
    });
  });
  
  return results;
}

// Render recommended recipe grid
function renderRecipes() {
  const container = document.getElementById('recipes-container');
  const emptyState = document.getElementById('recipes-empty-state');
  const summaryText = document.getElementById('recipe-summary-text');
  
  container.innerHTML = '';
  
  if (state.pantry.length === 0) {
    emptyState.style.display = 'flex';
    summaryText.textContent = '0 Matches Found';
    return;
  }
  
  const matchedRecipes = getRecipeMatches();
  
  // Filter for positive matches (>0%)
  let recommendations = matchedRecipes.filter(r => r.matchPct > 0);
  
  if (recommendations.length === 0) {
    emptyState.style.display = 'flex';
    summaryText.textContent = '0 Matches Found';
    return;
  }
  
  emptyState.style.display = 'none';
  summaryText.textContent = `${recommendations.length} Matches Found`;
  
  // Sort recommendations
  const sortBy = document.getElementById('select-recipe-sort').value;
  if (sortBy === 'match') {
    recommendations.sort((a,b) => b.matchPct - a.matchPct || a.missingCount - b.missingCount);
  } else if (sortBy === 'missing') {
    recommendations.sort((a,b) => a.missingCount - b.missingCount || b.matchPct - a.matchPct);
  } else if (sortBy === 'time') {
    recommendations.sort((a,b) => a.prepTime - b.prepTime);
  }
  
  recommendations.forEach(r => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.addEventListener('click', () => openRecipeDetails(r));
    
    // Check match difficulty badge styling
    let badgeClass = 'medium';
    if (r.matchPct >= 70) badgeClass = 'high';
    
    // Generate mini checklist mapping
    const checklistHTML = r.ingredientsDetailed.map(i => {
      if (i.matched) {
        return `<span class="chk-item has">✓ ${i.name}</span>`;
      } else {
        return `<span class="chk-item missing">${i.name}</span>`;
      }
    }).join('');
    
    const tagsHTML = r.tags.map(t => `<span class="tag-mini">${t}</span>`).join('');
    
    card.innerHTML = `
      <div class="recipe-card-banner">
        <img src="${r.image}" alt="${r.title}" loading="lazy">
        <div class="floating-match-badge ${badgeClass}">${r.matchPct}% Match</div>
      </div>
      <div class="recipe-card-content">
        <div class="recipe-title-row">
          <span class="recipe-cuisine">${r.cuisine} Cuisine</span>
          <h3>${r.title}</h3>
        </div>
        <div class="recipe-tags">${tagsHTML}</div>
        <div class="recipe-meta-brief">
          <span class="meta-brief-item">🕒 ${r.prepTime} mins</span>
          <span class="meta-brief-item">📈 ${r.difficulty}</span>
          <span class="meta-brief-item">🍴 ${r.ingredients.length} items</span>
        </div>
        <div class="match-checklist">
          <div class="match-checklist-title">Ingredient Checklist</div>
          <div class="checklist-items-row">${checklistHTML}</div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Open modal drawer with full directions
function openRecipeDetails(recipe) {
  const modal = document.getElementById('modal-recipe-details');
  
  document.getElementById('detail-recipe-banner').style.backgroundImage = `url(${recipe.image})`;
  document.getElementById('detail-cuisine-tag').textContent = recipe.cuisine;
  document.getElementById('detail-recipe-title').textContent = recipe.title;
  document.getElementById('detail-prep-time').textContent = `${recipe.prepTime} Mins`;
  document.getElementById('detail-difficulty').textContent = recipe.difficulty;
  document.getElementById('detail-match-rate').textContent = `${recipe.matchPct}%`;
  
  // Render required ingredient list mapping
  const ingList = document.getElementById('detail-ingredients-list');
  ingList.innerHTML = '';
  recipe.ingredientsDetailed.forEach(i => {
    const li = document.createElement('li');
    li.className = `detail-ing-item ${i.matched ? 'has' : 'missing'}`;
    
    const statusIcon = i.matched ? '✓' : '+';
    li.innerHTML = `
      <div class="det-ing-left">
        <span class="det-ing-icon">${i.matched ? '🥦' : '🛒'}</span>
        <span>${i.name}</span>
      </div>
      <span class="det-ing-amt">${i.amount}</span>
    `;
    
    // If missing, add to shopping list when clicking the item
    if (!i.matched) {
      li.style.cursor = 'pointer';
      li.title = "Click to add to Shopping List";
      li.addEventListener('click', () => {
        addToShoppingList(i.name, recipe.title);
        li.style.borderLeftColor = 'var(--color-secondary)';
        li.querySelector('.det-ing-icon').textContent = '⚡';
      });
    }
    ingList.appendChild(li);
  });

  // Render directions
  const stepsList = document.getElementById('detail-steps-list');
  stepsList.innerHTML = '';
  recipe.instructions.forEach((step, idx) => {
    const li = document.createElement('li');
    li.className = 'step-item';
    li.innerHTML = `
      <div class="step-circle">${idx + 1}</div>
      <span class="step-text">${step}</span>
    `;
    li.addEventListener('click', () => {
      li.classList.toggle('done');
    });
    stepsList.appendChild(li);
  });

  modal.classList.add('active');
}

// Add item to shopping lists
function addToShoppingList(name, recipeTitle) {
  const exists = state.shoppingList.some(s => s.name === name);
  if (!exists) {
    state.shoppingList.push({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: name,
      recipe: recipeTitle,
      checked: false
    });
    saveShopping();
  }
}

// ================= STATS & SHOPPING ENGINE =================

function renderStatsAndShopping() {
  renderShoppingList();
  renderDonutChart();
  renderEcoImpact();
}

// Render dynamic Shopping list
function renderShoppingList() {
  const container = document.getElementById('shopping-list-items');
  container.innerHTML = '';
  
  // Auto-generate shopping recommendations from high-match recipes
  const matchedRecipes = getRecipeMatches();
  
  // Compile unique missing items from matches >50%
  const recommendedShopping = [];
  matchedRecipes.forEach(recipe => {
    if (recipe.matchPct >= 40 && recipe.matchPct < 100) {
      recipe.ingredientsDetailed.forEach(ing => {
        if (!ing.matched) {
          const alreadySuggested = recommendedShopping.some(r => r.name === ing.name);
          const alreadyAdded = state.shoppingList.some(s => s.name === ing.name);
          
          if (!alreadySuggested && !alreadyAdded) {
            recommendedShopping.push({
              name: ing.name,
              recipe: recipe.title
            });
          }
        }
      });
    }
  });

  // Combine active user list + automated recommendations
  const allItems = [...state.shoppingList];
  
  recommendedShopping.forEach(rec => {
    allItems.push({
      id: 'rec-' + rec.name,
      name: rec.name,
      recipe: rec.recipe,
      checked: false,
      isRecommendation: true
    });
  });

  if (allItems.length === 0) {
    container.innerHTML = `<p style="font-size: 11px; text-align:center; padding: 20px 0; color:var(--color-text-muted)">Your shopping list is clear!</p>`;
    return;
  }

  allItems.forEach(item => {
    const div = document.createElement('div');
    div.className = `shopping-item ${item.checked ? 'checked' : ''}`;
    div.innerHTML = `
      <div class="shopping-item-left" onclick="toggleShoppingItem('${item.id}', ${item.isRecommendation || false}, '${item.name}', '${item.recipe}')">
        <div class="shopping-chk-box"></div>
        <div>
          <span class="shopping-item-name">${item.name}</span>
          <span class="shopping-item-rec">${item.recipe ? `for ${item.recipe}` : ''}</span>
        </div>
      </div>
      ${!item.isRecommendation ? `
        <button class="btn-delete-ing" onclick="deleteShoppingItem('${item.id}')" aria-label="Delete">
          &times;
        </button>
      ` : `
        <span style="font-size: 9px; color: var(--color-secondary); font-weight:700;">Rec</span>
      `}
    `;
    container.appendChild(div);
  });
}

window.toggleShoppingItem = function(id, isRec, name, recipe) {
  if (isRec) {
    // If it was just a recommendation, click-to-check converts it to active shopping list item, and checks it off
    state.shoppingList.push({
      id: Date.now().toString(),
      name: name,
      recipe: recipe,
      checked: true
    });
  } else {
    const idx = state.shoppingList.findIndex(s => s.id === id);
    if (idx !== -1) {
      state.shoppingList[idx].checked = !state.shoppingList[idx].checked;
      
      // Auto move checked shopping list items to pantry as a bonus
      if (state.shoppingList[idx].checked) {
        setTimeout(() => {
          // Add to pantry
          const item = state.shoppingList[idx];
          const matchedSug = INGREDIENT_SUGGESTIONS.find(s => s.name === item.name);
          const category = matchedSug ? matchedSug.category : 'Pantry';
          
          state.pantry.push({
            id: Date.now().toString(),
            name: item.name,
            category: category,
            quantity: 1,
            addedDate: Date.now()
          });
          
          // Delete from shopping
          state.shoppingList = state.shoppingList.filter(s => s.id !== id);
          savePantry();
          saveShopping();
          renderStatsAndShopping();
        }, 800);
      }
    }
  }
  saveShopping();
  renderStatsAndShopping();
};

window.deleteShoppingItem = function(id) {
  state.shoppingList = state.shoppingList.filter(s => s.id !== id);
  saveShopping();
  renderStatsAndShopping();
};

// Render custom SVG donut chart detailing categories
function renderDonutChart() {
  const categories = ['Vegetables', 'Fruits', 'Dairy', 'Proteins', 'Pantry'];
  const counts = { 'Vegetables': 0, 'Fruits': 0, 'Dairy': 0, 'Proteins': 0, 'Pantry': 0 };
  
  state.pantry.forEach(item => {
    if (counts[item.category] !== undefined) {
      counts[item.category] += item.quantity;
    }
  });

  const total = Object.values(counts).reduce((sum, v) => sum + v, 0);
  
  // Set percentage text in center of donut chart
  document.getElementById('chart-inner-val').textContent = total > 0 ? `${total} Pcs` : '0';

  let currentOffset = 0;
  const segments = [
    document.getElementById('chart-seg-1'),
    document.getElementById('chart-seg-2'),
    document.getElementById('chart-seg-3'),
    document.getElementById('chart-seg-4'),
    document.getElementById('chart-seg-5')
  ];

  const legendBox = document.getElementById('chart-legend-box');
  legendBox.innerHTML = '';

  const colors = ['#00f0ff', '#00ff87', '#ff005b', '#8b00ff', '#ffbd03'];

  categories.forEach((cat, index) => {
    const qty = counts[cat];
    const pct = total > 0 ? Math.round((qty / total) * 100) : 0;
    
    // Set SVG segment dashes
    const seg = segments[index];
    if (seg) {
      seg.setAttribute('stroke-dasharray', `${pct} 100`);
      seg.setAttribute('stroke-dashoffset', `${100 - currentOffset + 25}`); // +25 aligns starting point at 12 o'clock
      currentOffset += pct;
    }

    // Render legend item
    if (qty > 0) {
      const legendItem = document.createElement('div');
      legendItem.className = 'legend-item';
      legendItem.innerHTML = `
        <div class="legend-color-dot" style="background-color: ${colors[index]}"></div>
        <span>${CATEGORY_META[cat].icon} ${cat} (${qty})</span>
      `;
      legendBox.appendChild(legendItem);
    }
  });
}

// Food waste score tracker (Visual Simulation)
function renderEcoImpact() {
  // Assume each ingredient saved offsets 0.4kg of CO2 equivalent
  const totalSaved = state.pantry.length * 0.4;
  const co2El = document.getElementById('impact-co2-saved');
  co2El.textContent = `${totalSaved.toFixed(1)} kg`;
  
  // Max cap 10kg for visualization bounds
  const barPct = Math.min(100, Math.round((totalSaved / 10) * 100));
  document.getElementById('impact-progress-fill').style.width = `${Math.max(5, barPct)}%`;
}

// ================= TOUCHLESS GESTURE ENGINE (MEDIAPIPE HANDS) =================

// Connection indices for rendering hand skeletons (BlazePalm/Landmarks)
const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],       // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8],       // Index
  [5, 9], [9, 10], [10, 11], [11, 12],  // Middle
  [9, 13], [13, 14], [14, 15], [15, 16],// Ring
  [13, 17], [17, 18], [18, 19], [19, 20],// Pinky
  [0, 17]                               // Palm base
];

// Gesture state tracking
let lastHandPosition = null;
let gestureCooldown = 0; // ms

async function initMediaPipeHands() {
  if (typeof Hands === 'undefined') {
    console.warn("MediaPipe Hands library not ready. Retrying...");
    await new Promise(resolve => setTimeout(resolve, 800));
    return initMediaPipeHands();
  }

  try {
    state.mediaPipeHands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    });

    state.mediaPipeHands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.65,
      minTrackingConfidence: 0.65
    });

    state.mediaPipeHands.onResults(onHandResults);
    console.log("MediaPipe Hands successfully initialized for touchless controls.");
  } catch (err) {
    console.error("Failed to initialize MediaPipe Hands:", err);
  }
}

// Result callback from MediaPipe Hands
function onHandResults(results) {
  if (!state.camera.active || !state.touchlessMode) return;

  const canvas = state.camera.canvas;
  const ctx = state.camera.ctx;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (gestureCooldown > 0) {
    gestureCooldown -= 30; // approx 30ms decrements per frame
  }

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const landmarks = results.multiHandLandmarks[0];
    
    // Draw 21 keypoints and joints connections
    drawHandSkeleton(ctx, landmarks, canvas.width, canvas.height);
    
    // Run gesture detection
    if (gestureCooldown <= 0) {
      detectAndTriggerGestures(landmarks);
    }
  } else {
    lastHandPosition = null;
  }
}

// Render skeleton lines and joints
function drawHandSkeleton(ctx, landmarks, width, height) {
  // Draw skeleton lines in glowing cyan
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#00f0ff';

  HAND_CONNECTIONS.forEach(([startIdx, endIdx]) => {
    const start = landmarks[startIdx];
    const end = landmarks[endIdx];

    // Mirroring coordinates because front camera stream is mirrored
    const startX = (1 - start.x) * width;
    const startY = start.y * height;
    const endX = (1 - end.x) * width;
    const endY = end.y * height;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  });

  // Draw 21 joint landmark points in glowing hot pink
  ctx.fillStyle = '#ff005b';
  ctx.shadowColor = '#ff005b';
  ctx.shadowBlur = 10;

  landmarks.forEach((lm) => {
    const x = (1 - lm.x) * width;
    const y = lm.y * height;

    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2 * Math.PI);
    ctx.fill();
  });

  ctx.shadowBlur = 0; // Reset
}

// Gesture interpreter
function detectAndTriggerGestures(landmarks) {
  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const indexTip = landmarks[8];

  // 1. Pinch Detection (Index tip to Thumb tip)
  const pinchDist = Math.sqrt(
    Math.pow(thumbTip.x - indexTip.x, 2) +
    Math.pow(thumbTip.y - indexTip.y, 2)
  );

  if (pinchDist < 0.045) {
    triggerPinchAction();
    gestureCooldown = 1200; // Cooldown to prevent double click
    lastHandPosition = null;
    return;
  }

  // 2. Swipe Detection (Velocity tracking of palm base)
  if (lastHandPosition) {
    const dx = wrist.x - lastHandPosition.x;
    const dy = wrist.y - lastHandPosition.y;

    const SWIPE_THRESHOLD_X = 0.16;
    const SWIPE_THRESHOLD_Y = 0.14;

    if (Math.abs(dx) > SWIPE_THRESHOLD_X) {
      // Mirrored: dx > 0 is hand moving to user's left (mirrored Swipe Left)
      if (dx > 0) {
        triggerSwipeAction('left');
      } else {
        triggerSwipeAction('right');
      }
      gestureCooldown = 1000;
      lastHandPosition = null;
      return;
    }

    if (Math.abs(dy) > SWIPE_THRESHOLD_Y) {
      if (dy > 0) {
        triggerSwipeAction('down'); // swipe down -> scroll active container up
      } else {
        triggerSwipeAction('up');   // swipe up -> scroll active container down
      }
      gestureCooldown = 600;
      lastHandPosition = null;
      return;
    }
  } else {
    lastHandPosition = { x: wrist.x, y: wrist.y };
  }
}

// Gesture Actions
function triggerSwipeAction(direction) {
  console.log(`Touchless Swipe Registered: ${direction}`);
  playFeedbackChime();

  const tabSequence = ['tab-scan', 'tab-pantry', 'tab-recipes', 'tab-stats'];
  const currentIndex = tabSequence.indexOf(state.activeTab);

  if (direction === 'left') {
    const nextIndex = (currentIndex + 1) % tabSequence.length;
    switchTab(tabSequence[nextIndex]);
  } else if (direction === 'right') {
    const prevIndex = (currentIndex - 1 + tabSequence.length) % tabSequence.length;
    switchTab(tabSequence[prevIndex]);
  } else if (direction === 'up') {
    // Scroll active viewport down
    const container = document.querySelector('.app-content');
    if (container) {
      container.scrollBy({ top: 220, behavior: 'smooth' });
    }
  } else if (direction === 'down') {
    // Scroll active viewport up
    const container = document.querySelector('.app-content');
    if (container) {
      container.scrollBy({ top: -220, behavior: 'smooth' });
    }
  }
}

function triggerPinchAction() {
  console.log("Touchless Pinch Registered!");
  playFeedbackChime();

  // If confirm scan modal is active, commit items
  const confirmModal = document.getElementById('modal-scan-confirm');
  if (confirmModal.classList.contains('active')) {
    commitDetectionsToPantry();
    return;
  }

  // If recipe detail is open, check off the first uncompleted step
  const recipeModal = document.getElementById('modal-recipe-details');
  if (recipeModal.classList.contains('active')) {
    const firstUncompletedStep = document.querySelector('.step-item:not(.done)');
    if (firstUncompletedStep) {
      firstUncompletedStep.classList.add('done');
      // Visual pulse
      firstUncompletedStep.style.transform = 'scale(1.02)';
      setTimeout(() => firstUncompletedStep.style.transform = 'scale(1)', 200);
    }
    return;
  }

  // If on recipe tab, open details for the first matching recipe
  if (state.activeTab === 'tab-recipes') {
    const firstCard = document.querySelector('.recipe-card');
    if (firstCard) {
      firstCard.click();
    }
  }
}

// Play synth chime as a trigger confirmation
function playFeedbackChime() {
  try {
    if (window.audioEngine) {
      window.audioEngine.triggerSound(4, 0.4); // soft synth sound
    }
  } catch (e) {
    console.warn("Feedback audio failed to play:", e);
  }
}

// Simulated Hand Generator for Mock Scan Mode
function drawSimulatedHand(ctx, frameCount, width, height) {
  const t = (frameCount % 60) / 60; // 0 to 1 loop
  
  // Hand movement track path
  const centerX = width * 0.45 + Math.sin(t * Math.PI * 2) * 60;
  const centerY = height * 0.55 + Math.cos(t * Math.PI * 2) * 40;

  const baseLandmarks = [
    {x: 0, y: 100}, // Wrist
    {x: -40, y: 70}, {x: -70, y: 40}, {x: -90, y: 10}, {x: -110, y: -10}, // Thumb
    {x: -30, y: -20}, {x: -35, y: -65}, {x: -38, y: -95}, {x: -40, y: -125}, // Index
    {x: -5, y: -30}, {x: -5, y: -80}, {x: -5, y: -115}, {x: -5, y: -145},  // Middle
    {x: 20, y: -25}, {x: 25, y: -70}, {x: 28, y: -100}, {x: 30, y: -125},  // Ring
    {x: 45, y: -10}, {x: 55, y: -50}, {x: 62, y: -75}, {x: 68, y: -100}    // Pinky
  ];

  // Simulate a pinch action midway through
  if (t > 0.4 && t < 0.65) {
    baseLandmarks[8] = { x: -65, y: 5 }; // Index tip moves close to thumb tip
    baseLandmarks[4] = { x: -75, y: 5 }; // Thumb tip moves close to index tip
  }

  const landmarks = baseLandmarks.map(pt => {
    return {
      x: 1 - (centerX + pt.x) / width, // Mirror
      y: (centerY + pt.y) / height
    };
  });

  drawHandSkeleton(ctx, landmarks, width, height);
}
