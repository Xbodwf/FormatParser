chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  switch (true) {
    case item.filename.endsWith(".sb3"):
    case item.filename.endsWith(".sb2"):
    case item.filename.endsWith(".sb"):
      handleSBDownload(item, suggest, "sb3");
      break;
    case item.filename.endsWith(".zip"):
      handleZipDownload(item, suggest);
      break;
    case item.filename.endsWith(".json"):
      handleJSONDownload(item,suggest);
      break;
    case item.filename.endsWith(".js"):
    case item.filename.endsWith(".cjs"):
    case item.filename.endsWith(".mjs"):
    case item.filename.endsWith(".es6"):
    case item.filename.endsWith(".abk"):
      handleJSDownload(item,suggest);
      break;
    default:
      suggest({});
  }
});

function handleSBDownload(item, suggest, format) {
  chrome.downloads.search({ id: item.id }, (downloadItems) => {
    if (downloadItems.length > 0) {
      const downloadItem = downloadItems[0];
      const downloadUrl = downloadItem.url;

      // Create a new tab with the player.html page and pass the download URL
      chrome.tabs.create({
        url: `${chrome.runtime.getURL(`dist/pages/formats/.${format}/index.html`)}?url=${encodeURIComponent(downloadUrl)}`
      });

      // Cancel the download
      chrome.downloads.cancel(item.id);
    } else {
      suggest({}); // Allow the download to proceed as usual
    }
  });
}

function handleZipDownload(item, suggest) {
  chrome.downloads.search({ id: item.id }, (downloadItems) => {
    if (downloadItems.length > 0) {
      const downloadItem = downloadItems[0];
      const downloadUrl = downloadItem.url;

      // Create a new tab with the player.html page and pass the download URL
      chrome.tabs.create({
        url: `${chrome.runtime.getURL("dist/pages/formats/.zip/index.html")}?url=${encodeURIComponent(downloadUrl)}`
      });

      // Cancel the download
      chrome.downloads.cancel(item.id);
    } else {
      suggest({}); // Allow the download to proceed as usual
    }
  });
}

function handleJSONDownload(item, suggest) {
  chrome.downloads.search({ id: item.id }, (downloadItems) => {
    if (downloadItems.length > 0) {
      const downloadItem = downloadItems[0];
      const downloadUrl = downloadItem.url;

      // Create a new tab with the player.html page and pass the download URL
      chrome.tabs.create({
        url: `${chrome.runtime.getURL("dist/pages/formats/.json/index.html")}?url=${encodeURIComponent(downloadUrl)}`
      });

      // Cancel the download
      chrome.downloads.cancel(item.id);
    } else {
      suggest({}); // Allow the download to proceed as usual
    }
  });
}


window.addEventListener('ext-req', async (e) => {
  const { type, data } = e.detail

  switch (type) {
    case 'run-code': {
      let fn = new Function(`return (${data.function})(...arguments)`)

      let rs = await fn(...(data.args ?? []))
      sendExtResponse(type, rs)
      break
    }
  }
})

function sendExtResponse(type, data) {
  window.dispatchEvent(
    new CustomEvent('ext-res', {
      detail: { type, data },
    })
  )
}
