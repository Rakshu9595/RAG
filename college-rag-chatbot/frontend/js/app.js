const API = 'https://rag-1-5nxv.onrender.com/api';
const messages = document.querySelector('#messages');
const question = document.querySelector('#question');
let conversationId = null;
let authToken = localStorage.getItem('campusCompassToken');

// --- UI INITIALIZATION ---
if (authToken) {
    document.querySelector('#login-button').textContent = 'Signed in';
    document.querySelector('#header-register-button').hidden = true; // Hide register button if logged in
}

// --- PANEL TOGGLES ---
// Open Login Panel
document.querySelector('#login-button').addEventListener('click', () => {
    document.querySelector('#register-panel').hidden = true;
    document.querySelector('#login-panel').hidden = false;
    document.querySelector('#email').focus();
});

// Open Register Panel from the new Header button
document.querySelector('#header-register-button').addEventListener('click', () => {
    document.querySelector('#login-panel').hidden = true;
    document.querySelector('#register-panel').hidden = false;
    document.querySelector('#reg-name').focus();
});

// Close Login Panel
document.querySelector('#cancel-login').addEventListener('click', () => {
    document.querySelector('#login-panel').hidden = true;
});

// Close Register Panel
document.querySelector('#cancel-register').addEventListener('click', () => {
    document.querySelector('#register-panel').hidden = true;
});

// Switch from Login to Register (link inside the panel)
document.querySelector('#show-register').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#login-panel').hidden = true;
    document.querySelector('#register-panel').hidden = false;
    document.querySelector('#reg-name').focus();
});

// Switch from Register to Login (link inside the panel)
document.querySelector('#show-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#register-panel').hidden = true;
    document.querySelector('#login-panel').hidden = false;
    document.querySelector('#email').focus();
});


// --- LOGIN LOGIC ---
document.querySelector('#login-form').addEventListener('submit', async event => {
    event.preventDefault();
    
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const loginSubmitBtn = document.querySelector('#login-form button[type="submit"]');
    const errorElement = document.querySelector('#login-error');
    
    const originalText = loginSubmitBtn.textContent;
    loginSubmitBtn.disabled = true;
    errorElement.textContent = '';
    
    const maxRetries = 3;
    let attempt = 0;
    
    while (attempt < maxRetries) {
        try {
            loginSubmitBtn.textContent = attempt > 0 ? `Waking up server... (${attempt + 1}/${maxRetries})` : 'Signing in...';

            const response = await fetch(`${API}/auth/login`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                errorElement.textContent = result.error?.message || 'Sign in failed';
                break; 
            }
            
            authToken = result.data.token;
            localStorage.setItem('campusCompassToken', authToken);
            
            // Success! Update the UI
            document.querySelector('#login-panel').hidden = true;
            document.querySelector('#login-button').textContent = 'Signed in';
            document.querySelector('#header-register-button').hidden = true; // Hide register button
            errorElement.textContent = '';
            break; 
            
        } catch (error) {
            attempt++;
            if (attempt >= maxRetries) {
                errorElement.textContent = 'Server is taking too long to wake up. Please try again.';
            } else {
                await new Promise(resolve => setTimeout(resolve, 3500));
            }
        }
    }
    
    if (attempt >= maxRetries || errorElement.textContent) {
         loginSubmitBtn.textContent = originalText;
         loginSubmitBtn.disabled = false;
    }
});


// --- REGISTRATION LOGIC ---
document.querySelector('#register-form').addEventListener('submit', async event => {
    event.preventDefault();
    
    const name = document.querySelector('#reg-name').value;
    const email = document.querySelector('#reg-email').value;
    const password = document.querySelector('#reg-password').value;
    const department = document.querySelector('#reg-department').value || 'General';
    
    const regSubmitBtn = document.querySelector('#register-submit-btn');
    const errorElement = document.querySelector('#register-error');
    
    const originalText = regSubmitBtn.textContent;
    regSubmitBtn.disabled = true;
    errorElement.textContent = '';
    
    const maxRetries = 3;
    let attempt = 0;
    
    while (attempt < maxRetries) {
        try {
            regSubmitBtn.textContent = attempt > 0 ? `Waking up server... (${attempt + 1}/${maxRetries})` : 'Creating account...';

            const response = await fetch(`${API}/auth/register`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ name, email, password, department })
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                errorElement.textContent = result.error?.message || 'Registration failed';
                break; 
            }
            
            authToken = result.data.token;
            localStorage.setItem('campusCompassToken', authToken);
            
            // Success! Update the UI
            document.querySelector('#register-panel').hidden = true;
            document.querySelector('#login-button').textContent = 'Signed in';
            document.querySelector('#header-register-button').hidden = true; // Hide register button
            errorElement.textContent = '';
            break; 
            
        } catch (error) {
            attempt++;
            if (attempt >= maxRetries) {
                errorElement.textContent = 'Server is taking too long to wake up. Please try again.';
            } else {
                await new Promise(resolve => setTimeout(resolve, 3500)); 
            }
        }
    }
    
    if (attempt >= maxRetries || errorElement.textContent) {
         regSubmitBtn.textContent = originalText;
         regSubmitBtn.disabled = false;
    }
});


// --- CHAT & SUGGESTIONS LOGIC ---
document.querySelectorAll('.suggestions button').forEach(button => button.addEventListener('click', () => {
    question.value = button.textContent;
    question.focus();
}));

document.querySelector('#new-chat').addEventListener('click', () => {
    conversationId = null;
    messages.innerHTML = '<div class="welcome"><span class="welcome-icon">✦</span><p class="eyebrow">NEW CONVERSATION</p><h2>What would you like<br><em>to know?</em></h2><p>Ask about any policy, date, course, or service in the college knowledge base.</p></div>';
});

document.querySelector('#chat-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = question.value.trim();
    if (!text) return;
    if (!authToken) return window.alert('Sign in before asking a question.');
    
    append('user', text);
    question.value = '';
    const loading = append('assistant', 'Searching the college knowledge base...');
    
    try {
        const response = await fetch(`${API}${conversationId ? `/chat/${conversationId}/messages` : '/chat'}`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                authorization: `Bearer ${authToken}`
            },
            body: JSON.stringify({ question: text })
        });
        
        const result = await response.json();
        
        if (!response.ok) throw new Error(result.error?.message || 'Request failed');
        
        conversationId = result.data.conversationId;
        loading.remove();
        appendAssistant(result.data.message);
    } catch (error) {
        loading.textContent = error.message;
        loading.classList.add('error');
    }
});

function append(role, text) {
    const node = document.createElement('div');
    node.className = `message ${role}`;
    node.textContent = text;
    messages.append(node);
    messages.scrollTop = messages.scrollHeight;
    return node;
}

function appendAssistant(message) {
    const node = append('assistant', message.content);
    if (message.sources?.length) {
        const sources = document.createElement('div');
        sources.className = 'sources';
        sources.textContent = 'Sources: ';
        message.sources.forEach(source => {
            const badge = document.createElement('span');
            badge.className = 'source';
            badge.textContent = `${source.documentName}${source.pageNumber ? ` · p.${source.pageNumber}` : ''}`;
            sources.append(badge);
        });
        node.append(sources);
    }
}
