// The Copy button beside the install command. Some browser extensions stop pages from copying a command, as scams do that,
// and report that it worked. The browser sends a copy event only when it does copy, so without one the command is left
// selected, to be copied by hand, and the button says when it was. That's why this uses execCommand: navigator.clipboard
// sends no event.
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

  const sayCopied = () => {
    getSelection().removeAllRanges();
    button.textContent = "Copied!";
    said.classList.add("unseen");
    said.textContent = "Copied the command";
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "Copy";
      said.textContent = "";
    }, 2500);
  };

  const sayBlocked = () => {
    const blocked = document.createElement("strong");
    blocked.textContent = "Your browser, or an extension, blocked the copy.";
    button.textContent = "Blocked";
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = "Copy"; }, 2500);
    said.classList.add("unseen");
    void said.offsetWidth; // Without this, a second click wouldn't fade the line in again.
    said.classList.remove("unseen");
    said.replaceChildren(blocked, ` ${byHand}`);
  };

  const copiedByHand = () => {
    if (getSelection().toString().trim() !== command.textContent) return;
    document.removeEventListener("copy", copiedByHand);
    setTimeout(sayCopied); // The browser copies what's selected after this event, so it has to stay selected until then.
  };

  button.hidden = false;
  button.addEventListener("click", () => {
    document.removeEventListener("copy", copiedByHand);
    if (copy()) {
      sayCopied();
    } else {
      sayBlocked();
      document.addEventListener("copy", copiedByHand);
    }
  });
}
