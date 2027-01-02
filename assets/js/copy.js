// The Copy button beside the install command. It's hidden where a browser can't copy.
const button = document.getElementById("copy");
const said = document.getElementById("copied");

if (button && navigator.clipboard) {
  let timer;
  const say = (label, words) => {
    button.textContent = label;
    said.textContent = words;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "Copy";
      said.textContent = "";
    }, 2500);
  };
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("command").textContent);
      say("Copied", "Copied the command");
    } catch {
      getSelection().selectAllChildren(document.getElementById("command"));
      say("Selected", "The command is selected, ready to copy");
    }
  });
}
