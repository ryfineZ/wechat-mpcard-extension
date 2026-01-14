const statusEl = document.getElementById("status");
const cardListEl = document.getElementById("card-list");
const actionsEl = document.getElementById("actions");
const copyAllBtn = document.getElementById("copy-all");

function setStatus(message) {
  statusEl.textContent = message;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    // 兜底复制方案
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

function renderCards(cards) {
  cardListEl.innerHTML = "";

  cards.forEach((card) => {
    const item = document.createElement("div");
    item.className = "card-item";

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = card.label || `名片 ${card.index}`;

    const meta = document.createElement("div");
    meta.className = "card-meta";
    meta.textContent = `序号 ${card.index}`;

    const preview = document.createElement("pre");
    preview.className = "card-preview";
    preview.innerHTML = escapeHtml(card.html);

    const actions = document.createElement("div");
    actions.className = "card-actions-row";

    const copyBtn = document.createElement("button");
    copyBtn.className = "btn primary";
    copyBtn.type = "button";
    copyBtn.textContent = "复制";
    copyBtn.addEventListener("click", async () => {
      const ok = await copyToClipboard(card.html);
      copyBtn.textContent = ok ? "已复制" : "复制失败";
      setTimeout(() => {
        copyBtn.textContent = "复制";
      }, 1500);
    });

    actions.appendChild(copyBtn);
    item.appendChild(title);
    item.appendChild(meta);
    item.appendChild(preview);
    item.appendChild(actions);

    cardListEl.appendChild(item);
  });
}

function renderCopyAll(cards) {
  if (cards.length <= 1) {
    actionsEl.hidden = true;
    return;
  }
  actionsEl.hidden = false;
  copyAllBtn.onclick = async () => {
    const content = cards.map((card) => card.html).join("\n");
    const ok = await copyToClipboard(content);
    copyAllBtn.textContent = ok ? "全部已复制" : "复制失败";
    setTimeout(() => {
      copyAllBtn.textContent = "复制全部";
    }, 1500);
  };
}

function requestCardsFromActiveTab() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs && tabs[0];
    if (!tab || typeof tab.id !== "number") {
      setStatus("未找到可用的页面。");
      return;
    }
    chrome.tabs.sendMessage(tab.id, { type: "GET_MPCARDS" }, (response) => {
      if (chrome.runtime.lastError) {
        setStatus("当前页面无法读取名片，请刷新后重试。");
        return;
      }
      const cards = response && response.cards ? response.cards : [];
      if (!cards.length) {
        setStatus("未找到 mp-common-profile 名片。");
        return;
      }
      setStatus(`已找到 ${cards.length} 个名片。`);
      renderCopyAll(cards);
      renderCards(cards);
    });
  });
}

requestCardsFromActiveTab();
