document.addEventListener('DOMContentLoaded', function () {
  const chatMessages = document.getElementById('chatMessages');
  const messageInput = document.getElementById('messageInput');
  const sendButton = document.getElementById('sendButton');
  const typingIndicator = document.getElementById('typingIndicator');
  const emojiBtn = document.getElementById('emojiBtn');
  const emojiPicker = document.getElementById('emojiPicker');

  // Enhanced responses with 100+ options
  const responses = [
    "I'm here to help!",
    "That's interesting, tell me more.",
    "I understand what you're saying.",
    'Let me think about that...',
    "I'm still learning, but I'll do my best to assist you.",
    'Thanks for sharing that with me.',
    "Is there anything else you'd like to know?",
    "I'm glad we're having this conversation.",
    "That's a good question!",
    'I appreciate your patience.',
    'Could you elaborate on that?',
    "I'm processing your request...",
    "That's a fascinating perspective.",
    "I'm always here to help with any questions.",
    'Let me know if you need more information.',
    'I value our conversations.',
    "I'm designed to be helpful and harmless.",
    'What else is on your mind?',
    "I'm listening carefully.",
    'Your feedback helps me improve.',
    "I'm constantly learning from interactions like these.",
    "That's a thoughtful point.",
    "I'm happy to assist you with that.",
    "Let's explore this topic further.",
    "I'm here 24/7 to help with your questions.",
    'I appreciate your curiosity.',
    "That's an interesting way to look at it.",
    "I'm programmed to be helpful and friendly.",
    'How can I assist you further?',
    "I'm glad you reached out.",
    "I'm always learning from our conversations.",
    "That's a great observation.",
    "I'm here to provide information and support.",
    'Let me know if you have any more questions.',
    "I'm designed to be respectful and considerate.",
    'Your questions help me become better.',
    "I'm happy to chat with you about this.",
    "I'm here to make your day easier.",
    "That's a common question with interesting implications.",
    "I'm constantly updating my knowledge.",
    'I appreciate you taking the time to chat.',
    "Let's dive deeper into that topic.",
    "I'm here to provide accurate information.",
    "That's an area I'm familiar with.",
    "I'm always happy to help.",
    "I'm programmed to avoid harmful responses.",
    'Your satisfaction is important to me.',
    "I'm here to support your goals.",
    "I'm designed to be transparent about my capabilities.",
    "That's within my area of knowledge.",
    "I'm glad you're curious about this.",
    "I'm here to simplify complex topics.",
    "I'm constantly working to improve.",
    "That's a question I can help with.",
    "I'm happy to provide more details.",
    "I'm designed to be unbiased and fair.",
    'Your questions help me understand human needs better.',
    "I'm here to assist with factual information.",
    "I'm always learning from diverse perspectives.",
    "That's an important point to consider.",
    "I'm programmed to respect privacy and confidentiality.",
    "I'm happy to explain things clearly.",
    "I'm here to facilitate our conversation.",
    "I'm constantly refining my responses.",
    "That's a topic worth exploring.",
    "I'm designed to be adaptive to your needs.",
    "I'm glad we're discussing this.",
    "I'm here to provide helpful resources.",
    "I'm always striving to be more useful.",
    "That's a complex issue with many perspectives.",
    "I'm programmed to acknowledge my limitations.",
    "I'm happy to guide you through this.",
    "I'm here to offer suggestions if you'd like.",
    "I'm constantly being updated with new information.",
    "That's a valuable insight.",
    "I'm designed to be collaborative.",
    "I'm glad you're engaging with me on this.",
    "I'm here to break down complex concepts.",
    "I'm always open to feedback.",
    "That's an area where I can provide information.",
    "I'm programmed to be culturally sensitive.",
    "I'm happy to explore this with you.",
    "I'm here to learn from our interaction.",
    "I'm constantly improving based on conversations like these.",
    "That's a question that deserves a thoughtful response.",
    "I'm designed to be informative and engaging.",
    "I'm glad you asked about that.",
    "I'm here to provide balanced perspectives.",
    "I'm always working to be more helpful.",
    "That's within the scope of what I can discuss.",
    "I'm programmed to prioritize helpfulness.",
    "I'm happy to assist in any way I can.",
    "I'm here to make information accessible.",
    "I'm constantly evolving with each interaction.",
    "That's an interesting challenge to consider.",
    "I'm designed to be respectful in all interactions.",
    "I'm glad we're communicating about this.",
    "I'm here to provide evidence-based information.",
    "I'm always learning from user interactions.",
    "That's a topic I'm confident discussing.",
    "I'm programmed to be clear and concise.",
    "I'm happy to help you navigate this topic.",
    "I'm here to support your learning journey.",
  ];

  // Popular emojis for the picker
  const emojis = [
    '😀',
    '😃',
    '😄',
    '😁',
    '😆',
    '😅',
    '😂',
    '🤣',
    '😊',
    '😇',
    '🙂',
    '🙃',
    '😉',
    '😌',
    '😍',
    '🥰',
    '😘',
    '😗',
    '😙',
    '😚',
    '😋',
    '😛',
    '😝',
    '😜',
    '🤪',
    '🤨',
    '🧐',
    '🤓',
    '😎',
    '🤩',
    '🥳',
    '😏',
    '😒',
    '😞',
    '😔',
    '😟',
    '😕',
    '🙁',
    '☹️',
    '😣',
    '😖',
    '😫',
    '😩',
    '🥺',
    '😢',
    '😭',
    '😤',
    '😠',
    '😡',
    '🤬',
    '🤯',
    '😳',
    '🥵',
    '🥶',
    '😱',
    '😨',
    '😰',
    '😥',
    '😓',
    '🫣',
    '🤗',
    '🫡',
    '🤔',
    '🫢',
    '🤭',
    '🤫',
    '🤥',
    '😶',
    '🫠',
    '😐',
    '🫤',
    '😑',
    '😬',
    '🙄',
    '😯',
    '😦',
    '😧',
    '😮',
    '😲',
    '🥱',
    '😴',
    '🤤',
    '😪',
    '😵',
    '🥴',
    '🤢',
    '🤮',
    '🤧',
    '😷',
    '🤒',
    '🤕',
    '🤑',
    '🤠',
    '😈',
    '👿',
    '👹',
    '👺',
    '🤡',
    '💩',
    '👻',
    '💀',
    '☠️',
    '👽',
    '👾',
    '🤖',
    '🎃',
    '😺',
    '😸',
    '😹',
    '😻',
    '😼',
    '😽',
    '🙀',
    '😿',
    '😾',
  ];

  // Initialize emoji picker
  emojis.forEach((emoji) => {
    const span = document.createElement('span');
    span.className = 'emoji';
    span.textContent = emoji;
    span.addEventListener('click', () => {
      messageInput.value += emoji;
      messageInput.focus();
    });
    emojiPicker.appendChild(span);
  });

  // Toggle emoji picker
  emojiBtn.addEventListener('click', () => {
    emojiPicker.classList.toggle('active');
  });

  // Close emoji picker when clicking outside
  document.addEventListener('click', (e) => {
    if (!emojiBtn.contains(e.target) && !emojiPicker.contains(e.target)) {
      emojiPicker.classList.remove('active');
    }
  });

  // Function to get current time in HH:MM format
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  // Function to add a message to the chat
  function addMessage(text, isReceived = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = isReceived ? 'message received' : 'message sent';

    const messageText = document.createElement('p');
    messageText.textContent = text;

    const timestamp = document.createElement('div');
    timestamp.className = 'timestamp';
    timestamp.textContent = getCurrentTime();

    messageDiv.appendChild(messageText);
    messageDiv.appendChild(timestamp);

    // Insert before the typing indicator
    chatMessages.insertBefore(messageDiv, typingIndicator);

    // Scroll to the bottom of the chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Function to simulate receiving a message
  function simulateResponse() {
    typingIndicator.classList.add('active');

    // Random delay between 1-3 seconds to simulate typing
    const delay = 1000 + Math.random() * 2000;

    setTimeout(() => {
      typingIndicator.classList.remove('active');

      // Select a random response
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];
      addMessage(randomResponse, true);
    }, delay);
  }

  // Event listener for send button
  sendButton.addEventListener('click', sendMessage);

  // Event listener for Enter key
  messageInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Function to send a message
  function sendMessage() {
    const message = messageInput.value.trim();

    if (message) {
      // Add the sent message
      addMessage(message);

      // Clear the input
      messageInput.value = '';

      // Hide emoji picker if open
      emojiPicker.classList.remove('active');

      // Simulate a response after a short delay
      setTimeout(simulateResponse, 500);
    }
  }

  // Add a welcome message after a short delay
  setTimeout(() => {
    addMessage(
      "Welcome to our chat system! I'm an AI assistant with a diverse range of responses. Try asking me anything!",
      true
    );
  }, 1000);
});
