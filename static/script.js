let messages = [];

const chatbox = document.getElementById('chatbox');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const darkToggle = document.getElementById('darkToggle');
const clearBtn = document.getElementById('clearBtn');
const typingIndicator = document.getElementById('typingIndicator');

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

sendBtn.addEventListener('click', sendMessage);
darkToggle.addEventListener('click', toggleDark);
clearBtn.addEventListener('click', clearChat);

function addMessage(role, content) {
  messages.push({role, content});
  const div = document.createElement('div');
  div.className = `message ${role}`;
  div.innerHTML = `
    <div class="avatar">${role === 'user' ? '👤' : '🤖'}</div>
    <div class="bubble">${content}</div>
  `;
  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping(show = true) {
  typingIndicator.style.display = show ? 'flex' : 'none';
}

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  userInput.value = '';
  addMessage('user', message);
  showTyping(true);
  sendBtn.disabled = true;

  try {
    const response = await fetch('/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({message})
    });
    
    const data = await response.json();
    showTyping(false);
    addMessage('bot', data.reply);
  } catch (error) {
    showTyping(false);
    addMessage('bot', 'Error: Could not connect. Check console.');
    console.error(error);
  }
  
  sendBtn.disabled = false;
  userInput.focus();
}

function toggleDark() {
  document.body.classList.toggle('dark');
  darkToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}

function clearChat() {
  messages = [];
  chatbox.innerHTML = '<div class="welcome"><p>Chat cleared! Start new conversation. 😊</p></div>';
}

// Initial welcome
document.addEventListener('DOMContentLoaded', () => {
  userInput.focus();
});
