const BACKEND_URL = "https://SEU_BACKEND_RENDER.onrender.com/api/chat"; // URL do seu backend no Render

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", () => {
  const message = userInput.value.trim();
  if (!message) return;
  appendMessage(message, "user-msg");
  userInput.value = "";
  getAIResponse(message);
});

function appendMessage(text, className) {
  const msg = document.createElement("div");
  msg.classList.add("msg", className);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(message) {
  appendMessage("🤖 AI Marcos Jeferson está pensando...", "bot-msg");

  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    chatBox.lastChild.remove();
    appendMessage(data.reply, "bot-msg");
  } catch (err) {
    chatBox.lastChild.remove();
    appendMessage("⚠️ Erro ao conectar com a IA.", "bot-msg");
    console.error(err);
  }
}
