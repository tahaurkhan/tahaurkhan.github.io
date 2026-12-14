(function () {
  const FILE_META = {
    "README.md": { lang: "Markdown", badge: "MD", badgeClass: "badge-md", label: "README.md" },
    "projects/voxelCubeLauncher.md": { lang: "Markdown Preview", badge: "APK", badgeClass: "badge-apk", label: "voxelCubeLauncher.md" },
    "skills.ts": { lang: "TypeScript", badge: "TS", badgeClass: "badge-ts", label: "skills.ts" },
    "experience.yml": { lang: "YAML", badge: "YML", badgeClass: "badge-yml", label: "experience.yml" },
    "contact.sh": { lang: "Shell Script", badge: "$_", badgeClass: "badge-sh", label: "contact.sh" }
  };

  let openTabs = ["README.md", "skills.ts", "experience.yml", "contact.sh", "projects/voxelCubeLauncher.md"];
  let activeFile = "README.md";

  const sidebar = document.getElementById("sidebar");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const tabBar = document.getElementById("tabBar");
  const titlebarText = document.getElementById("titlebarText");
  const breadcrumbFile = document.getElementById("breadcrumbFile");
  const statusLang = document.getElementById("statusLang");
  const emptyEditor = document.getElementById("emptyEditor");
  const terminalPanel = document.getElementById("terminalPanel");
  const terminalBody = document.getElementById("terminalBody");
  const termOutput = document.getElementById("termOutput");
  const termInput = document.getElementById("termInput");
  const actExplorer = document.getElementById("actExplorer");

  function isMobile() {
    return window.innerWidth <= 600;
  }

  function closeMobileDrawer() {
    if (isMobile()) {
      sidebar.classList.add("collapsed");
      drawerBackdrop.classList.remove("open");
      actExplorer.classList.remove("active");
    }
  }

  if (isMobile()) {
    sidebar.classList.add("collapsed");
    actExplorer.classList.remove("active");
  }

  function toggleSidebar() {
    const willOpen = sidebar.classList.contains("collapsed");
    sidebar.classList.toggle("collapsed", !willOpen);
    actExplorer.classList.toggle("active", willOpen);
    if (isMobile()) {
      drawerBackdrop.classList.toggle("open", willOpen);
    }
  }

  actExplorer.addEventListener("click", toggleSidebar);
  drawerBackdrop.addEventListener("click", closeMobileDrawer);

  function renderTabs() {
    tabBar.innerHTML = "";
    openTabs.forEach((file) => {
      const meta = FILE_META[file];
      const tab = document.createElement("div");
      tab.className = "tab" + (file === activeFile ? " active" : "");
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", file === activeFile ? "true" : "false");

      const badge = document.createElement("span");
      badge.className = "file-badge " + meta.badgeClass;
      badge.textContent = meta.badge;

      const label = document.createElement("span");
      label.textContent = meta.label || file;

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "tab-close";
      closeBtn.innerHTML = "&times;";
      closeBtn.title = "Close " + file;
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTab(file);
      });

      tab.appendChild(badge);
      tab.appendChild(label);
      tab.appendChild(closeBtn);
      tab.addEventListener("click", () => openFile(file));
      tabBar.appendChild(tab);
    });
  }

  function openFile(file) {
    if (!FILE_META[file]) return;
    if (!openTabs.includes(file)) {
      openTabs.push(file);
    }
    activeFile = file;

    document.querySelectorAll(".code-file").forEach((el) => {
      el.classList.toggle("active", el.dataset.file === file);
    });
    document.querySelectorAll("#explorerList .file-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.file === file);
    });
    emptyEditor.classList.remove("active");

    titlebarText.textContent = `${file} — tahaur-portfolio — Visual Studio Code`;
    breadcrumbFile.textContent = file;
    statusLang.textContent = FILE_META[file].lang;
    renderTabs();
    closeMobileDrawer();
  }

  function closeTab(file) {
    const idx = openTabs.indexOf(file);
    if (idx === -1) return;
    openTabs.splice(idx, 1);

    if (openTabs.length === 0) {
      activeFile = null;
      document.querySelectorAll(".code-file").forEach((el) => el.classList.remove("active"));
      document.querySelectorAll("#explorerList .file-item").forEach((el) => el.classList.remove("active"));
      emptyEditor.classList.add("active");
      titlebarText.textContent = "tahaur-portfolio — Visual Studio Code";
      breadcrumbFile.textContent = "welcome";
      statusLang.textContent = "Plain Text";
      renderTabs();
      return;
    }

    if (activeFile === file) {
      const nextFile = openTabs[Math.max(0, idx - 1)];
      openFile(nextFile);
    } else {
      renderTabs();
    }
  }

  // Wire explorer items & quick-open buttons
  document.querySelectorAll("#explorerList .file-item").forEach((item) => {
    item.addEventListener("click", () => openFile(item.dataset.file));
  });

  document.querySelectorAll("[data-open-file]").forEach((btn) => {
    btn.addEventListener("click", () => openFile(btn.dataset.openFile));
  });

  document.getElementById("treeToggle").addEventListener("click", () => {
    const list = document.getElementById("explorerList");
    list.style.display = list.style.display === "none" ? "block" : "none";
  });

  const projectsFolderList = document.getElementById("projectsFolderList");
  const projectsFolderArrow = document.getElementById("projectsFolderArrow");
  document.getElementById("projectsFolderToggle").addEventListener("click", () => {
    const isCollapsed = projectsFolderList.classList.toggle("collapsed");
    projectsFolderArrow.textContent = isCollapsed ? "▸" : "▾";
  });

  window.PortfolioIDE = {
    FILE_META,
    openFile,
    renderTabs
  };

  renderTabs();
})();
