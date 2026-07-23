const API_URL = 'http://localhost:5000/api';

// --- Auth Helpers ---
function toggleAuth() {
  document.getElementById('loginBox').classList.toggle('hidden');
  document.getElementById('registerBox').classList.toggle('hidden');
}

function checkAuth() {
  const token = localStorage.getItem('token');
  if (!token && !window.location.pathname.endsWith('index.html')) {
    window.location.href = 'index.html';
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// --- API Calls ---
async function apiCall(endpoint, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const config = { method, headers };
  if (body) config.body = JSON.stringify(body);

  const res = await fetch(`${API_URL}${endpoint}`, config);
  const data = await res.json();
  if (!res.ok) throw new Error(data.msg || 'API Error');
  return data;
}

// --- Event Listeners ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const data = await apiCall('/auth/login', 'POST', {
        email: loginForm.loginEmail.value,
        password: loginForm.loginPassword.value
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = 'dashboard.html';
    } catch (err) { alert(err.message); }
  });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const data = await apiCall('/auth/register', 'POST', {
        fullName: registerForm.regName.value,
        email: registerForm.regEmail.value,
        usn: registerForm.regUsn.value,
        department: registerForm.regDept.value,
        yearSemester: registerForm.regYear.value,
        password: registerForm.regPassword.value
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = 'dashboard.html';
    } catch (err) { alert(err.message); }
  });
}

// --- Dashboard Logic ---
async function loadDashboard() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if(user) {
        const nameEl = document.getElementById('userName');
        if(nameEl) nameEl.innerText = user.fullName;
    }

    const listings = await apiCall('/listings');
    
    // Simplistic separation based on current Date for mock purposes
    const today = new Date().toDateString();
    
    const todayItems = [];
    const yesterdayItems = [];
    
    listings.forEach(item => {
        const itemDate = new Date(item.date).toDateString();
        if(itemDate === today) todayItems.push(item);
        else yesterdayItems.push(item);
    });

    renderCards('todayItems', todayItems);
    renderCards('yesterdayItems', yesterdayItems);
    renderCards('upcomingItems', []); // Placeholder for future logic
  } catch (err) {
    console.error(err);
  }
}

function renderCards(containerId, items) {
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = '';
  
  if(items.length === 0) {
      container.innerHTML = '<p style="color: var(--text-light);">No items found.</p>';
      return;
  }

  items.forEach(item => {
    const badgeClass = item.type === 'lost' ? 'badge-lost' : 'badge-found';
    container.innerHTML += `
      <div class="card">
        <img src="${item.image || 'https://via.placeholder.com/300x200?text=No+Image'}" class="card-img" alt="${item.title}">
        <div class="card-body">
          <span class="badge ${badgeClass}">${item.type}</span>
          <span class="badge" style="background:#e5e7eb; color: #374151; margin-left:5px;">${item.status}</span>
          <h4 class="card-title">${item.title}</h4>
          <p class="card-meta" style="margin-bottom: 5px;">📍 ${item.location} | 🕒 ${new Date(item.date).toLocaleDateString()}</p>
          <p class="card-meta">👤 By: ${item.postedBy.fullName}</p>
          <button class="btn btn-outline" style="width:100%" onclick="initiateChat('${item._id}', '${item.postedBy._id}')">Contact / Claim</button>
        </div>
      </div>
    `;
  });
}

async function initiateChat(listingId, ownerId) {
    const user = JSON.parse(localStorage.getItem('user'));
    if(!user) return;
    if(user.id === ownerId) {
        alert("This is your own post.");
        return;
    }
    
    try {
        const chat = await apiCall('/chat/initiate', 'POST', {
            listingId,
            otherUserId: ownerId
        });
        window.location.href = `chat.html?id=${chat._id}`;
    } catch (err) {
        alert(err.message);
    }
}
