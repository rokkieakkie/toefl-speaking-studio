const printDataKeys = ["printDay5", "printSpeaking", "printEmailWriting", "printDiscussionWriting"] as const;

export type PrintDataKey = typeof printDataKeys[number];
export type PrintSetting = { key: PrintDataKey; value: string };

function applyPrintSetting(body: HTMLElement, setting?: PrintSetting) {
  printDataKeys.forEach((key) => delete body.dataset[key]);
  if (setting) body.dataset[setting.key] = setting.value;
}

function showPrintPageFallback(printUrl: string) {
  const existingFallback = document.getElementById("print-page-fallback");
  if (existingFallback instanceof HTMLAnchorElement) {
    existingFallback.href = printUrl;
    return;
  }

  const fallback = document.createElement("a");
  fallback.id = "print-page-fallback";
  fallback.href = printUrl;
  fallback.target = "_blank";
  fallback.rel = "noreferrer";
  fallback.textContent = "Open print page";
  fallback.setAttribute("role", "status");
  Object.assign(fallback.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: "9999",
    padding: "13px 18px",
    borderRadius: "999px",
    background: "#173f67",
    color: "#ffffff",
    fontWeight: "800",
    textDecoration: "none",
    boxShadow: "0 10px 28px rgba(23, 63, 103, 0.28)",
  });
  document.body.appendChild(fallback);
}

export function printCurrentPage(setting?: PrintSetting) {
  const body = document.body;

  if (window.self !== window.top) {
    const printUrl = new URL(window.location.href);
    printUrl.searchParams.set("print", "1");
    const selectedResource = document.querySelector<HTMLElement>("main")?.dataset.selectedResource;
    if (selectedResource) printUrl.searchParams.set("resource", selectedResource);
    if (setting) {
      printUrl.searchParams.set("printKey", setting.key);
      printUrl.searchParams.set("printValue", setting.value);
    } else {
      printUrl.searchParams.delete("printKey");
      printUrl.searchParams.delete("printValue");
    }

    let printWindow: Window | null = null;
    try {
      printWindow = window.open(printUrl.toString(), "_blank");
    } catch {
      // A sandboxed side pane can block popup creation.
    }

    if (printWindow) {
      printWindow.opener = null;
      printWindow.focus();
      return;
    }

    showPrintPageFallback(printUrl.toString());
    return;
  }

  applyPrintSetting(body, setting);

  const cleanUp = () => printDataKeys.forEach((key) => delete body.dataset[key]);
  window.addEventListener("afterprint", cleanUp, { once: true });

  // Keep the print call inside the original click event. Safari may block a
  // print dialog when it is delayed through animation frames.
  window.focus();
  window.print();
}

export function readPrintRequest(search: string): PrintSetting | undefined | null {
  const params = new URLSearchParams(search);
  if (params.get("print") !== "1") return null;

  const key = params.get("printKey");
  const value = params.get("printValue");
  if (!key || !value || !printDataKeys.includes(key as PrintDataKey)) return undefined;
  return { key: key as PrintDataKey, value };
}

export function preparePrintPage(setting?: PrintSetting) {
  applyPrintSetting(document.body, setting);
}

