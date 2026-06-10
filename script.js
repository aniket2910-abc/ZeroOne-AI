const API_KEY = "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";

async function getAIResponse(message){

try{

const response = await fetch(
"https://openrouter.ai/api/v1/chat/completions",
{
method:"POST",

headers:{
"Authorization": `Bearer ${API_KEY}`,
"Content-Type":"application/json"
},

body:JSON.stringify({

model:"openai/gpt-3.5-turbo",

messages:[
{
role:"system",
content:"You are ZeroOne AI, a smart and friendly AI assistant."
},
{
role:"user",
content:message
}
]

})

}
);

const data = await response.json();

console.log(data);

return data.choices[0].message.content;

}catch(error){

console.log(error);

return "Something went wrong 😢";

}

}

async function sendMessage(){

const input = document.getElementById("userInput");

const message = input.value.trim();

if(message === "") return;

const chatBox = document.getElementById("chatBox");

chatBox.innerHTML += `
<div class="user-message">
${message}
</div>
`;

input.value = "";

const typingDiv = document.createElement("div");

typingDiv.className = "bot-message";

typingDiv.innerHTML = "Typing...";

chatBox.appendChild(typingDiv);

chatBox.scrollTop = chatBox.scrollHeight;

const aiReply = await getAIResponse(message);

typingDiv.remove();

chatBox.innerHTML += `
<div class="bot-message">
${aiReply}
</div>
`;

chatBox.scrollTop = chatBox.scrollHeight;

}

document
.getElementById("userInput")
.addEventListener("keypress", function(e){

if(e.key === "Enter"){
sendMessage();
}

});


const micBtn = document.getElementById("micBtn");
const userInput = document.getElementById("userInput");
const popup = document.getElementById("voicePopup");

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;

micBtn.addEventListener("click", () => {

recognition.start();

});

recognition.onstart = () => {

popup.style.display = "block";

};

recognition.onend = () => {

popup.style.display = "none";

};

recognition.onresult = (event) => {

const text = event.results[0][0].transcript;

userInput.value = text;

popup.style.display = "none";

};

recognition.onerror = () => {

popup.style.display = "none";

alert("Mic error");

};