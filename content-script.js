(() => {
  const ATTR_KEYS = [
    "nickname",
    "data-nickname",
    "name",
    "data-name",
    "data-title",
    "title",
    "data-username",
    "username",
    "user_name",
    "data-id",
    "id"
  ];

  function buildLabel(el, index) {
    for (const key of ATTR_KEYS) {
      const value = el.getAttribute(key);
      if (value && value.trim()) {
        return value.trim();
      }
    }

    const text = (el.textContent || "").trim();
    if (text) {
      return text.length > 30 ? `${text.slice(0, 30)}...` : text;
    }

    return `名片 ${index + 1}`;
  }

  function collectCards() {
    const nodes = Array.from(document.querySelectorAll("mp-common-profile"));
    return nodes.map((node, index) => {
      return {
        index: index + 1,
        label: buildLabel(node, index),
        html: node.outerHTML
      };
    });
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message && message.type === "GET_MPCARDS") {
      const cards = collectCards();
      sendResponse({ cards });
    }
  });
})();
