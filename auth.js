// Frontend Authentication Helper
const API_URL = 'http://localhost:3000';
let authToken = localStorage.getItem('authToken');

// Register function
async function registerWithValues(fullName, email, password) {
  if (!fullName || !email || !password) {
    alert('All fields are required');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password })
    });

    const data = await response.json();
    if (data.success) {
      // Save the provided name so dashboard can show it immediately
      try { localStorage.setItem('userFullName', fullName); } catch(e){}
      alert('Registration successful!');
      // Redirect to dashboard
      window.location.href = 'index2.html';
    } else {
      alert('Error: ' + data.message);
    }
  } catch (error) {
    alert('Error registering: ' + error.message);
  }
}

// Login function
async function loginWithValues(email, password) {
  if (!email || !password) {
    alert('Email and password are required');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    if (data.success) {
      authToken = data.token;
      localStorage.setItem('authToken', authToken);
        // store user's full name for dashboard heading
        if (data.user && data.user.fullName) {
          try { localStorage.setItem('userFullName', data.user.fullName); } catch(e){}
        }
        alert('Login successful!');
      // Redirect to dashboard
      window.location.href = 'index2.html';
    } else {
      alert('Error: ' + data.message);
    }
  } catch (error) {
    alert('Error logging in: ' + error.message);
  }
}

// Get user profile (requires valid token)
async function getProfile() {
  if (!authToken) {
    alert('No token found. Please login first.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    if (data.success) {
      // cache name if available
      if (data.user && data.user.fullName) {
        try { localStorage.setItem('userFullName', data.user.fullName); } catch(e){}
      }
      console.log('User profile:', data.user);
      return data.user;
    } else {
      alert('Error: ' + data.message);
    }
  } catch (error) {
    alert('Error fetching profile: ' + error.message);
  }
}

// Logout function
async function logout() {
  try {
    await fetch(`${API_URL}/api/logout`, { method: 'POST' });
    authToken = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('userFullName');
    alert('Logged out successfully');
    window.location.href = 'login.html';
  } catch (error) {
    alert('Error logging out: ' + error.message);
  }
}

// Check if user is logged in
function isAuthenticated() {
  return !!localStorage.getItem('authToken');
}
