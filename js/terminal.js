(function () {
  const { FILE_META, openFile } = window.PortfolioIDE;
  const terminalPanel = document.getElementById("terminalPanel");
  const terminalBody = document.getElementById("terminalBody");
  const termOutput = document.getElementById("termOutput");
  const termInput = document.getElementById("termInput");

  // Terminal toggle
  function toggleTerminal(forceOpen) {
    const hidden = terminalPanel.classList.contains("hidden");
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : hidden;
    terminalPanel.classList.toggle("hidden", !shouldOpen);
    if (shouldOpen) termInput.focus();
  }

  document.getElementById("actTerminal").addEventListener("click", () => toggleTerminal());
  document.getElementById("btnToggleTermTop").addEventListener("click", () => toggleTerminal());
  document.getElementById("termCloseBtn").addEventListener("click", () => toggleTerminal(false));
  document.getElementById("statusProblems").addEventListener("click", () => toggleTerminal());
  document.getElementById("btnPrintCv").addEventListener("click", () => window.print());
  document.getElementById("termClearBtn").addEventListener("click", () => {
    termOutput.innerHTML = "";
  });

  terminalBody.addEventListener("click", () => termInput.focus());

  // Terminal CLI
  const cmdHistory = [];
  let historyIdx = -1;

  function appendTermLine(text, cls) {
    const div = document.createElement("div");
    div.className = "term-line " + (cls || "term-out");
    div.textContent = text;
    termOutput.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    const echo = document.createElement("div");
    echo.className = "term-line";
    echo.innerHTML = `<span class="term-prompt">tahaur@mumbai</span>:<span class="term-path">~/portfolio</span>$ `;
    echo.appendChild(document.createTextNode(trimmed));
    termOutput.appendChild(echo);

    if (!trimmed) {
      terminalBody.scrollTop = terminalBody.scrollHeight;
      return;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1];

    switch (cmd) {
      case "help":
        appendTermLine("Available commands:");
        appendTermLine("  whoami      - Print developer profile & education");
        appendTermLine("  projects    - Open projects.json & list repositories");
        appendTermLine("  skills      - Open skills.ts & summarize stack");
        appendTermLine("  experience  - Open experience.yml (QA, OSS & labs)");
        appendTermLine("  contact     - Open contact.sh (DM form, WhatsApp, email)");
        appendTermLine("  resume      - Open printable PDF CV dialog");
        appendTermLine("  github      - Open https://github.com/tahaurkhan");
        appendTermLine("  clear       - Clear terminal output");
        break;
      case "whoami":
        appendTermLine("Tahaur Nazrul Islam Khan | Software Developer (Java/Kotlin) & Manual QA");
        appendTermLine("Location : Mumbai, Maharashtra, India");
        appendTermLine("Education: BCA (YCMOU, 2026)");
        openFile("README.md");
        break;
      case "projects":
        appendTermLine("Opening projects/voxelCubeLauncher.md...");
        appendTermLine("  • VoxelCubeLauncher (Kotlin / OpenGL ES 3.0) [VoxelCubeLauncher.apk + QR]");
        openFile("projects/voxelCubeLauncher.md");
        break;
      case "skills":
        appendTermLine("Opening skills.ts...");
        appendTermLine("  Languages : Java, Kotlin, Python, SQL");
        appendTermLine("  Android   : Jetpack Compose & Glance, OpenGL ES 3.0, Room, ADB/Gradle");
        appendTermLine("  Systems/QA: Linux Mint, SQLite tuning, Manual/Exploratory QA, Git/CI");
        openFile("skills.ts");
        break;
      case "experience":
        appendTermLine("Opening experience.yml...");
        appendTermLine("  Status     : Fresher (No formal work experience)");
        appendTermLine("  Education  : BCA (YCMOU, 2026)");
        appendTermLine("  Simulations: Tata iQ GenAI (Forage), Google Cloud GenAI Labs");
        openFile("experience.yml");
        break;
      case "contact":
        appendTermLine("Opening contact.sh...");
        appendTermLine("  Email   : x.tahaur@gmail.com | tahaur.3@gmail.com");
        appendTermLine("  Phone   : +91 93269 64930");
        appendTermLine("  WhatsApp: https://wa.me/919326964930");
        openFile("contact.sh");
        break;
      case "resume":
        appendTermLine("Launching PDF CV print dialog...");
        window.print();
        break;
      case "github":
        appendTermLine("Opening https://github.com/tahaurkhan ...");
        window.open("https://github.com/tahaurkhan", "_blank", "noopener");
        break;
      case "open":
      case "cat":
        if (arg && FILE_META[arg]) {
          appendTermLine("Opening " + arg + "...");
          openFile(arg);
        } else {
          appendTermLine("Usage: open <README.md|projects/voxelCubeLauncher.md|skills.ts|experience.yml|contact.sh>", "term-err");
        }
        break;
      case "ls":
        appendTermLine("README.md  projects/  skills.ts  experience.yml  contact.sh");
        break;
      case "clear":
        termOutput.innerHTML = "";
        break;
      default:
        appendTermLine(`bash: ${cmd}: command not found. Type 'help' for available commands.`, "term-err");
    }
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = termInput.value;
      if (val.trim()) {
        cmdHistory.push(val);
        historyIdx = cmdHistory.length;
      }
      termInput.value = "";
      runCommand(val);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        termInput.value = cmdHistory[historyIdx];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        termInput.value = cmdHistory[historyIdx];
      } else {
        historyIdx = cmdHistory.length;
        termInput.value = "";
      }
    }
  });
})();
