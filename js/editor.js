(function () {
  const FILE_META = {
    "README.md": {
      lang: "Markdown",
      badge: "MD",
      badgeClass: "badge-md",
      label: "README.md",
      url: "index.html"
    },
    "projects/voxelCubeLauncher.md": {
      lang: "Markdown Preview",
      badge: "APK",
      badgeClass: "badge-apk",
      label: "voxelCubeLauncher.md",
      url: "projects/voxelCubeLauncher.html"
    },
    "skills.ts": {
      lang: "TypeScript",
      badge: "TS",
      badgeClass: "badge-ts",
      label: "skills.ts",
      url: "skills.html"
    },
    "experience.yml": {
      lang: "YAML",
      badge: "YML",
      badgeClass: "badge-yml",
      label: "experience.yml",
      url: "experience.html"
    },
    "contact.sh": {
      lang: "Shell Script",
      badge: "$_",
      badgeClass: "badge-sh",
      label: "contact.sh",
      url: "contact.html"
    }
  };

  const DEFAULT_TABS = [
    "README.md",
    "skills.ts",
    "experience.yml",
    "contact.sh",
    "projects/voxelCubeLauncher.md"
  ];
  const TABS_STORAGE_KEY = "portfolio_open_tabs";

  const basePath = document.body.dataset.basePath || "";
  let activeFile = document.body.dataset.activeFile || "README.md";

  function loadOpenTabs() {
    try {
      const raw = sessionStorage.getItem(TABS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((f) => Boolean(FILE_META[f]));
          if (!valid.includes(activeFile) && FILE_META[activeFile]) {
            valid.push(activeFile);
          }
          return valid;
        }
      }
    } catch (err) {
      // Ignore storage errors
    }
    return [...DEFAULT_TABS];
  }

  function saveOpenTabs(tabs) {
    try {
      sessionStorage.setItem(TABS_STORAGE_KEY, JSON.stringify(tabs));
    } catch (err) {
      // Ignore storage errors
    }
  }

  let openTabs = loadOpenTabs();
  saveOpenTabs(openTabs);

  const sidebar = document.getElementById("sidebar");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const tabBar = document.getElementById("tabBar");
  const titlebarText = document.getElementById("titlebarText");
  const breadcrumbFile = document.getElementById("breadcrumbFile");
  const statusLang = document.getElementById("statusLang");
  const emptyEditor = document.getElementById("emptyEditor");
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
      if (!meta) return;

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

  function syncActiveUI(file) {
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
  }

  function openFile(file) {
    if (!FILE_META[file]) return;
    if (!openTabs.includes(file)) {
      openTabs.push(file);
      saveOpenTabs(openTabs);
    }

    if (file === activeFile && !emptyEditor.classList.contains("active")) {
      closeMobileDrawer();
      return;
    }

    const targetArticle = document.querySelector(`.code-file[data-file="${file}"]`);
    if (targetArticle && file === activeFile) {
      emptyEditor.classList.remove("active");
      syncActiveUI(file);
      closeMobileDrawer();
      return;
    }

    window.location.href = basePath + FILE_META[file].url;
  }

  function closeTab(file) {
    const idx = openTabs.indexOf(file);
    if (idx === -1) return;
    openTabs.splice(idx, 1);
    saveOpenTabs(openTabs);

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
      window.location.href = basePath + FILE_META[nextFile].url;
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

  if (FILE_META[activeFile]) {
    syncActiveUI(activeFile);
  } else {
    renderTabs();
  }
})();
