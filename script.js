document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const initialTime = document.getElementById('initial-time');

    // --- GEMINI API CONFIGURATION ---
    // Loading from .env using Vite
    const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 
    
    // Maintain chat history for basic conversations
    let chatHistory = [];

    // Set initial time
    initialTime.textContent = getCurrentTime();

    // Theme toggle logic
    let isDarkMode = false;
    themeToggleBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.setAttribute('data-theme', 'dark');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            document.body.removeAttribute('data-theme');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    });

    // Helper: Get current time
    function getCurrentTime() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; 
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    // Helper: Scroll to bottom
    function scrollToBottom() {
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: 'smooth'
        });
    }

    // Handle sending message
    async function sendMessage() {
        const text = userInput.value.trim();
        if (text === '') return;

        // 1. Add user message
        addUserMessage(text);
        userInput.value = '';
        
        // Add to history
        chatHistory.push({ role: "user", parts: [{ text: text }] });

        // 2. Show typing indicator
        const typingIndicator = showTypingIndicator();

        // 3. Process bot response via Gemini API
        try {
            const botReply = await callGeminiAPI(chatHistory);
            typingIndicator.remove();
            
            // Add bot response to history and UI
            chatHistory.push({ role: "model", parts: [{ text: botReply }] });
            addBotMessage(botReply);
        } catch (error) {
            typingIndicator.remove();
            console.error("Error calling Gemini API:", error);
            addBotMessage(`Oops! I'm having a little trouble connecting right now. 🥺 <br><br> <small>Error details: ${error.message}</small>`);
            // Remove the failed user message from history so it doesn't break future calls
            chatHistory.pop();
        }
    }

    // Add user message to UI
    function addUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user-message';
        msgDiv.innerHTML = `
            <div class="message-content">${escapeHTML(text)}</div>
            <div class="message-time">${getCurrentTime()}</div>
        `;
        chatBox.appendChild(msgDiv);
        scrollToBottom();
    }

    // Add bot message to UI
    function addBotMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message bot-message';
        msgDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <div class="message-time">${getCurrentTime()}</div>
        `;
        chatBox.appendChild(msgDiv);
        scrollToBottom();
    }

    // Show typing indicator
    function showTypingIndicator() {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message bot-message';
        msgDiv.innerHTML = `
            <div class="message-content typing-indicator">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        `;
        chatBox.appendChild(msgDiv);
        scrollToBottom();
        return msgDiv;
    }

    // Call Gemini 2.5 Flash API
    async function callGeminiAPI(history) {
        if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
            return "Hi there! I'm Aura. To make me super smart, please add your Gemini API key in the `.env` file! 🔑✨";
        }

        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

        const systemInstruction = {
            parts: [{ text: "You are Aura, an exceptionally friendly, neat, cheerful, and highly attractive assistant. Keep your answers concise, visually appealing using emojis, and well-structured. Use basic HTML tags like <br> for newlines or <b> for bolding instead of markdown, as your output is rendered as HTML." }]
        };

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: history,
                systemInstruction: systemInstruction
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API error ${response.status}: ${errorText}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates.length > 0) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error("No response generated from Gemini");
        }
    }

    // Utility: prevent XSS attacks
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Event listeners for input
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
