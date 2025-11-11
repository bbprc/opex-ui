import "./style.css";
const input = document.getElementById("chat-input") as HTMLInputElement;
const sendBtn = document.getElementById("send-btn") as HTMLButtonElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const messages = document.getElementById("messages") as HTMLDivElement;
const filesTab = document.getElementById("tab-files") as HTMLButtonElement | null;
const suggTab  = document.getElementById("tab-suggestions") as HTMLButtonElement | null;

function appendMessage(text: string) {
  const el = document.createElement("div");
  el.className = "px-4 py-2 bg-white border border-gray-200 rounded-lg";
  el.textContent = text;
  messages?.appendChild(el);
}

function submit() {
  const v = input?.value.trim();
  if (!v) return;
  appendMessage(v);
  input.value = "";
}

function setActive(which: "files" | "suggestions") {
    const active =
      "px-3 py-1.5 rounded-md bg-white text-gray-900 font-medium ring-1 ring-gray-200 shadow-sm";
    const inactive = "px-3 py-1.5 rounded-md text-gray-700 hover:bg-gray-200";
  
    if (filesTab && suggTab) {
      if (which === "files") {
        filesTab.className = active;
        suggTab.className = inactive;
      } else {
        filesTab.className = inactive;
        suggTab.className = active;
      }
    }
  }
  filesTab?.addEventListener("click", () => setActive("files"));
  suggTab?.addEventListener("click", () => setActive("suggestions"));

sendBtn?.addEventListener("click", submit);
input?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submit();
});

addBtn?.addEventListener("click", () => {
  input.value = (input.value ? input.value + " " : "") + "[attachment]";
  input.focus();
});

console.log("OPEX UI loaded (TS + Tailwind)");
