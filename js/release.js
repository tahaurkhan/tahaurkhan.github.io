(function () {
  const vclDownloadBtn = document.getElementById("vclDownloadBtn");
  if (!vclDownloadBtn) return;

  // VoxelCubeLauncher Release + Install Counter + QR
  let githubDownloads = 1;
  const localClicksKey = "fn_vcl_local_downloads";
  function getLocalClicks() {
    return parseInt(localStorage.getItem(localClicksKey) || "0", 10) || 0;
  }
  function updateInstallBadge() {
    const el = document.getElementById("vclInstallCount");
    if (!el) return;
    const total = githubDownloads + getLocalClicks();
    el.textContent = `Installed / Downloads: ${total}`;
  }
  updateInstallBadge();

  document.getElementById("vclDownloadBtn").addEventListener("click", () => {
    localStorage.setItem(localClicksKey, String(getLocalClicks() + 1));
    updateInstallBadge();
  });

  document.getElementById("vclQrToggle").addEventListener("click", () => {
    const card = document.getElementById("vclQrCard");
    const btn = document.getElementById("vclQrToggle");
    const shown = card.classList.toggle("show-mobile");
    btn.textContent = shown ? "Hide QR Code" : "Show QR Code";
  });

  async function hydrateVoxelCubeRelease() {
    try {
      const res = await fetch("https://api.github.com/repos/tahaurkhan/voxelCubeLauncher/releases/latest");
      if (!res.ok) return;
      const rel = await res.json();
      const apk = (rel.assets || []).find((a) => a.name.toLowerCase().endsWith(".apk"));
      if (!apk) return;

      document.getElementById("vclVersionBadge").textContent = rel.tag_name || "v1.0.1";
      document.getElementById("vclAssetName").textContent = apk.name;
      if (apk.size) {
        document.getElementById("vclAssetSize").textContent = (apk.size / (1024 * 1024)).toFixed(1) + " MB";
      }
      document.getElementById("vclDownloadBtn").href = apk.browser_download_url;
      document.getElementById("vclDownloadBtn").textContent = `Download ${apk.name}`;
      document.getElementById("vclQrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(apk.browser_download_url)}`;
      githubDownloads = typeof apk.download_count === "number" ? apk.download_count : githubDownloads;
      updateInstallBadge();
    } catch (err) {
      // Keep default v1.0.1 metadata if offline or rate-limited
    }
  }
  hydrateVoxelCubeRelease();
})();
