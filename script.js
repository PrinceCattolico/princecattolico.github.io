const REPO_COMMANDS = {
  "01": {
    name: "CS-Resume-Checker",
    lines: [
      "git clone https://github.com/PrinceCattolico/CS-Resume-Checker.git",
      "python -m venv .venv && pip install -r requirements.txt",
      "python -m ats_matcher seed && python -m ats_matcher web",
    ],
    codespaces: "https://codespaces.new/PrinceCattolico/CS-Resume-Checker",
  },
  "02": {
    name: "Game-Deal-Scout",
    lines: [
      "git clone https://github.com/PrinceCattolico/Game-Deal-Scout.git",
      "python -m venv .venv && pip install -r requirements.txt",
      "python -m deal_scout seed && python -m deal_scout web",
    ],
    codespaces: "https://codespaces.new/PrinceCattolico/Game-Deal-Scout",
  },
  "03": {
    name: "HackathonPlus-Scout",
    lines: [
      "git clone https://github.com/PrinceCattolico/HackathonPlus-Scout.git",
      "python -m venv .venv && pip install -r requirements.txt",
      "python -m opp_scout seed && python -m opp_scout web",
    ],
    codespaces: "https://codespaces.new/PrinceCattolico/HackathonPlus-Scout",
  },
  "04": {
    name: "Northampton-Job-Scout",
    lines: [
      "git clone https://github.com/PrinceCattolico/Northampton-Job-Scout.git",
      "python -m venv .venv && pip install requests python-dotenv",
      "python agent.py",
    ],
    codespaces: "https://codespaces.new/PrinceCattolico/Northampton-Job-Scout",
  },
  "05": {
    name: "Salary-Bench-API",
    lines: [
      "git clone https://github.com/PrinceCattolico/Salary-Bench-API.git",
      "python -m venv .venv && pip install -r requirements.txt",
      "python -m salary_bench seed && python -m salary_bench serve",
    ],
    codespaces: "https://codespaces.new/PrinceCattolico/Salary-Bench-API",
  },
};

let activeKey = "01";
const cmdLinesEl = document.getElementById("cmd-lines");
const csLinkEl = document.getElementById("run-cs-link");
const copyBtn = document.getElementById("copy-cmd");

function renderCommands(key) {
  activeKey = key;
  const spec = REPO_COMMANDS[key];
  if (!spec || !cmdLinesEl || !csLinkEl) return;

  cmdLinesEl.innerHTML = spec.lines
    .map(
      (line, idx) =>
        `<div class="cmd-line"><span class="cmd-idx">0${idx + 1}</span><span>${line}</span></div>`
    )
    .join("");

  csLinkEl.href = spec.codespaces;
  csLinkEl.textContent = `Open ${spec.name} in Codespaces \u2192`;
}

document.querySelectorAll(".switch-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".switch-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderCommands(btn.dataset.repo);
  });
});

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const text = REPO_COMMANDS[activeKey].lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1400);
    } catch {
      copyBtn.textContent = "Select text";
    }
  });
}
