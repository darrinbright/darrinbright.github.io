(() => {
  const citation = document.getElementById("citation");
  const message = document.getElementById("msg");

  // Leave the direct .bib download in place on browsers without dialogs.
  if (typeof citation.showModal !== "function") return;

  document.querySelector("[data-bib]").addEventListener("click", (event) => {
    if (event.altKey || event.shiftKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    message.textContent = "";
    citation.showModal();
  });

  // Browsers can ignore the download attribute on local file links.
  const entry = citation.querySelector("pre");
  if (location.protocol === "file:") {
    const file = new Blob([entry.textContent + "\n"], { type: "application/x-bibtex" });
    citation.querySelector("a[download]").href = URL.createObjectURL(file);
  }

  citation.addEventListener("click", (event) => {
    if (event.target !== citation) return;
    const box = citation.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) {
      citation.close();
    }
  });

  document.getElementById("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(entry.textContent);
      message.textContent = "Copied";
    } catch {
      // Keep the citation easy to copy when the browser blocks clipboard access.
      const selection = window.getSelection();
      selection.selectAllChildren(entry);
      message.textContent = "Citation selected. Use your device’s copy command.";
    }
  });
})();
