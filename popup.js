const pdfList = document.getElementById("pdfList");
const clearBtn = document.getElementById("clearBtn");

function loadPdfs() {
  chrome.storage.local.get("capturedPdfs", (data) => {
    const pdfs = data.capturedPdfs || [];

    if (pdfs.length === 0) {
      pdfList.textContent = "No PDFs captured yet.";
      return;
    }

    pdfList.innerHTML = "";

    pdfs.forEach((pdf) => {
      const div = document.createElement("div");
      div.className = "pdf-item";

      const date = new Date(pdf.time).toLocaleTimeString();
      div.innerHTML = `
      <small>${date}</small>
      <a href="${pdf.url}" target="_blank" title="Open PDF">Open PDF</a>
      <button class="copy-btn" data-url="${pdf.url}">Copy Link</button>
    `;

    pdfList.appendChild(div);

    div.querySelector('.copy-btn').addEventListener('click', function() {
      navigator.clipboard.writeText(this.getAttribute('data-url'));
    });
    });
  });
}

loadPdfs();

clearBtn.addEventListener("click", () => {
  chrome.storage.local.remove("capturedPdfs");
  capturedPdfs = [];
  pdfList.innerHTML = "<em>List cleared.</em>";
});