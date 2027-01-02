// The Select button beside the install command. It doesn't copy by itself: some browser extensions block pages that put a
// command on the clipboard, as scams do that, and the page can't tell that they did.
const button = document.getElementById("select");
const command = document.getElementById("command");
const said = document.getElementById("selected");

if (button && command) {
  const keys = /Mac/.test(navigator.platform) ? "⌘C" : "Ctrl+C";
  const next = matchMedia("(pointer: coarse)").matches ? "Selected" : `Press ${keys}`;
  let timer;
  button.hidden = false;
  button.addEventListener("click", () => {
    getSelection().selectAllChildren(command);
    button.textContent = next;
    said.textContent = "The command is selected, ready to copy";
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "Select";
      said.textContent = "";
    }, 4000);
  });
}
