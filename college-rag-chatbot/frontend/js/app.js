const API = 'https://rag-1-5nxv.onrender.com/api';
const messages = document.querySelector('#messages');
const question = document.querySelector('#question');
let conversationId = null;
let authToken = localStorage.getItem('campusCompassToken');
document.querySelector('#login-button').addEventListener('click', async () => {
	document.querySelector('#login-panel').hidden = false;
	document.querySelector('#email').focus();
});
document.querySelector('#cancel-login').addEventListener('click', () => { document.querySelector('#login-panel').hidden = true; });
document.querySelector('#login-form').addEventListener('submit', async event => {
	event.preventDefault();
	const response = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: document.querySelector('#email').value, password: document.querySelector('#password').value }) });
	const result = await response.json();
	if (!response.ok) { document.querySelector('#login-error').textContent = result.error?.message || 'Sign in failed'; return; }
	authToken = result.data.token;
	localStorage.setItem('campusCompassToken', authToken);
	document.querySelector('#login-panel').hidden = true;
	document.querySelector('#login-button').textContent = 'Signed in';
});
document.querySelectorAll('.suggestions button').forEach(button => button.addEventListener('click', () => { question.value = button.textContent; question.focus(); }));
document.querySelector('#new-chat').addEventListener('click', () => { conversationId = null; messages.innerHTML = '<div class="welcome"><span class="welcome-icon">✦</span><p class="eyebrow">NEW CONVERSATION</p><h2>What would you like<br><em>to know?</em></h2><p>Ask about any policy, date, course, or service in the college knowledge base.</p></div>'; });
document.querySelector('#chat-form').addEventListener('submit', async event => { event.preventDefault(); const text = question.value.trim(); if (!text) return; if (!authToken) return window.alert('Sign in before asking a question.'); append('user', text); question.value = ''; const loading = append('assistant', 'Searching the college knowledge base...'); try { const response = await fetch(`${API}${conversationId ? `/chat/${conversationId}/messages` : '/chat'}`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${authToken}` }, body: JSON.stringify({ question: text }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error?.message || 'Request failed'); conversationId = result.data.conversationId; loading.remove(); appendAssistant(result.data.message); } catch (error) { loading.textContent = error.message; loading.classList.add('error'); } });
function append(role, text) { const node = document.createElement('div'); node.className = `message ${role}`; node.textContent = text; messages.append(node); messages.scrollTop = messages.scrollHeight; return node; }
function appendAssistant(message) { const node = append('assistant', message.content); if (message.sources?.length) { const sources = document.createElement('div'); sources.className = 'sources'; sources.textContent = 'Sources: '; message.sources.forEach(source => { const badge = document.createElement('span'); badge.className = 'source'; badge.textContent = `${source.documentName}${source.pageNumber ? ` · p.${source.pageNumber}` : ''}`; sources.append(badge); }); node.append(sources); } }