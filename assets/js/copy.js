// The Copy button beside the install command. Some browser extensions stop pages from copying a command, as scams do that,
// and report that it worked. The browser sends a copy event only when it does copy, so without one the command is left
// selected, to be copied by hand. That's why this uses execCommand: navigator.clipboard sends no event.
const button = document.getElementById("copy");
const command = document.getElementById("command");
const said = document.getElementById("copied");

if (button && command) {
  const keys = /Mac/.test(navigator.platform) ? "⌘C" : "Ctrl+C";
  const byHand = matchMedia("(pointer: coarse)").matches ? "The command is selected, so you can copy it yourself." : `The command is selected, so press ${keys}.`;
  let timer;

  const copy = () => {
    let copied = false;
    const heard = () => { copied = true; };
    getSelection().selectAllChildren(command);
    document.addEventListener("copy", heard, { once: true });
    try {
      return document.execCommand("copy") && copied;
    } catch {
      return false;
    } finally {
      document.removeEventListener("copy", heard);
    }
  };

  button.hidden = false;
  button.addEventListener("click", () => {
    const copied = copy();
    clearTimeout(timer);
    button.textContent = copied ? "Copied" : "Copy";
    said.classList.toggle("unseen", copied);
    said.textContent = copied ? "Copied the command" : `Your browser, or an extension, blocked the copy. ${byHand}`;
    if (!copied) return;
    getSelection().removeAllRanges();
    timer = setTimeout(() => {
      button.textContent = "Copy";
      said.textContent = "";
    }, 2500);
  });
}
