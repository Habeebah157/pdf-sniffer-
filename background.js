let capturedPdfs = [];

chrome.webRequest.onCompleted.addListener(
  (details) => {
    console.log("DETAILS", details)
    const url = details.url;

    const isPdf =
      url.toLowerCase().includes(".pdf") ||
      details.responseHeaders?.some(
        (h) =>
          h.name.toLowerCase() === "content-type" &&
          h.value?.includes("application/pdf")
      );

    if (isPdf) {
      const entry = {
        url: url,
        time: new Date().toISOString(),
        tabId: details.tabId,
      };

      if (!capturedPdfs.some((pdf) => pdf.url === url)) {
        capturedPdfs.push(entry);
        chrome.storage.local.set({ capturedPdfs: capturedPdfs });
      }

      console.log("PDF Captured:", entry);
    }
  },
  {
    urls: ["https://*/*", "http://*/*"]
  },
  ["responseHeaders"]
);

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getPdfs") {
    sendResponse({ pdfs: capturedPdfs });
  }
});