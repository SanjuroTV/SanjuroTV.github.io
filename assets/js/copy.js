// The Copy button beside the install command. Some browser extensions stop pages from copying a command, as scams do that,
// and report that it worked. The browser sends a copy event only when it does copy, so without one the command is left
// selected, to be copied by hand, and the line under it says when it was. That's why this uses execCommand:
// navigator.clipboard sends no event.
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

  const copiedByHand = () => {
    if (getSelection().toString().trim() !== command.textContent) return;
    document.removeEventListener("copy", copiedByHand);
    said.textContent = "Copied";
    said.classList.add("done");
    timer = setTimeout(() => {
      said.classList.add("unseen");
      said.textContent = "";
    }, 3500);
  };

  button.hidden = false;
  button.addEventListener("click", () => {
    document.removeEventListener("copy", copiedByHand);
    const copied = copy();
    clearTimeout(timer);
    button.textContent = copied ? "Copied" : "Copy";
    said.classList.remove("done");
    said.classList.toggle("unseen", copied);
    said.textContent = copied ? "Copied the command" : "";
    if (!copied) {
      const blocked = document.createElement("strong");
      blocked.textContent = "Your browser, or an extension, blocked the copy.";
      said.append(blocked, ` ${byHand}`);
      document.addEventListener("copy", copiedByHand);
      return;
    }
    getSelection().removeAllRanges();
    timer = setTimeout(() => {
      button.textContent = "Copy";
      said.textContent = "";
    }, 2500);
  });
}
