function sendMessage() {
  let input = document.getElementById("userInput");
  let text = input.value;

  if (text.trim() === "") return;

  addMessage("Tú", text, "user");

  let response = getBotResponse(text);

  setTimeout(() => {
    addMessage("IA", response, "bot");
  }, 500);

  input.value = "";
}

function addMessage(sender, text, className) {
  let chat = document.getElementById("chat");

  let msg = document.createElement("div");
  msg.classList.add("message", className);
  msg.innerHTML = `<b>${sender}:</b> ${text}`;

  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function getBotResponse(text) {
  text = text.toLowerCase();

  if (text.includes("hola")) {
    return "Hola 👋, ¿cómo estás?";
  }

  if (text.includes("quien eres")) {
    return "Soy una IA básica creada con HTML y JS.";
  }

  if (text.includes("ayuda")) {
    return "Escribí: hola, quien eres, o cualquier cosa.";
  }

  return "No entiendo eso todavía 🤖";
}