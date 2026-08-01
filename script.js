const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');
const demoForm = document.getElementById('demoForm');
const formNote = document.getElementById('formNote');

const responses = [
  "I can help with programs, tuition, scholarships, deadlines, transfer admissions, and international requirements. For a production version, this chat would connect to your university-approved knowledge base.",
  "A strong next step is to compare programs by degree level, delivery format, tuition, and admission requirements. I can also help connect you with an admissions counselor.",
  "This demo uses sample responses. The live GPTAdmissions product would answer with citations from approved university webpages and documents."
];

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;

  const userMessage = document.createElement('div');
  userMessage.className = 'message user';
  userMessage.textContent = value;
  chatBody.appendChild(userMessage);
  chatInput.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    const botMessage = document.createElement('div');
    botMessage.className = 'message bot';
    botMessage.textContent = responses[Math.floor(Math.random() * responses.length)];
    chatBody.appendChild(botMessage);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);
});

demoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(demoForm);
  const firstName = data.get('firstName');
  formNote.textContent = `Thank you, ${firstName}. Your demo request has been recorded in this browser. Connect this form to your preferred CRM or form endpoint before launch.`;
  formNote.style.color = '#14764f';
  demoForm.reset();
});
