async function sendExtMessage(type, data) {
  window.dispatchEvent(new CustomEvent('ext-req', { detail: { type, data } }))

  return new Promise((res) => {
    function handleResponse(e) {
      const detail = e.detail
      if (detail.type == type) {
        window.removeEventListener('ext-res', handleResponse)
        return res(detail.data)
      }
    }
    window.addEventListener('ext-res', handleResponse)
  })
}

window.sendExtMessage = sendExtMessage


function fixedparser(html, elementname) {
  const htmlString = html;

  // 创建一个DOMParser实例
  const parser = new DOMParser();

  // 解析HTML字符串为DOM对象
  const doc = parser.parseFromString(htmlString, 'text/html');

  const formatparserroot = doc.querySelector('format-parser');
  const root = formatparserroot.getAttribute('reset');
  const elements = doc.querySelectorAll('[src],[href]');
  elements.forEach(element => {
    if (element.hasAttribute('src')) {
      let srcValue = element.getAttribute('src');
      srcValue = resolveRelativePath(srcValue, root);
      element.setAttribute('src', srcValue);
    }
    if (element.hasAttribute('href')) {
      let hrefValue = element.getAttribute('href');
      hrefValue = resolveRelativePath(hrefValue, root);
      element.setAttribute('href', hrefValue);
    }
  });


  const modifiedHtmlString = doc[elementname].innerHTML;
  return modifiedHtmlString;
}
function resolveRelativePath(path, root) {
  let chr;
  if (typeof chrome !== 'undefined' && typeof chrome.runtime !== 'undefined') {
    chr = chrome.runtime.getURL;
  } else {
    chr = null;
  }

  const baseUrl = (chr || function (e) { return e })(root);
  const resolvedUrl = new URL(path, baseUrl).href;

  // Handle the case where path is a relative path
  if (!path.startsWith('/') && !path.startsWith('http://') && !path.startsWith('https://') && !path.startsWith('extension://') && !path.startsWith('chrome-extension://')) {
    // Ensure root ends with a slash if it's not empty
    const adjustedRoot = root.endsWith('/') ? root : root + '/';
    return new URL(path, adjustedRoot).href;
  }

  return resolvedUrl;
}

function removex() {
  return new Promise((resolve) => {
    Object.entries(document.body.children).forEach(a => {
      a[1].parentNode.removeChild(a[1])
    })
    Object.entries(document.head.children).forEach(a => {
      a[1].parentNode.removeChild(a[1])
    })
    resolve()
  })

}
switch (true) {
  case window.location.href.toLowerCase().endsWith('.js'):
  case window.location.href.toLowerCase().endsWith('.cjs'):
  case window.location.href.toLowerCase().endsWith('.mjs'):
  case window.location.href.toLowerCase().endsWith('.es6'):
  case window.location.href.toLowerCase().endsWith('.pac'):
  case window.location.href.toLowerCase().endsWith('.css'):
  case window.location.href.toLowerCase().endsWith('.json'):
  case window.location.href.toLowerCase().endsWith('.xml'):
  case window.location.href.toLowerCase().endsWith('.yaml'):
  case window.location.href.toLowerCase().endsWith('.adofai'):
  case window.location.href.toLowerCase().endsWith('.npmrc'):
  case window.location.href.toLowerCase().endsWith('.bat'):
  case window.location.href.toLowerCase().endsWith('.cmd'):
  case window.location.href.toLowerCase().endsWith('.sh'):
  case window.location.href.toLowerCase().endsWith('.md'):
  case window.location.href.toLowerCase().endsWith('.markdown'):
  
    let src = `${chrome.runtime.getURL(`dist/pages/formats/.-w3c/index.html`)}`;
    document.addEventListener('DOMContentLoaded', () => {
      removex().then(() => {
        fetch(location.href).then(response => response.text()).then(r => {
          const iframe = document.createElement('iframe');
          const s = iframe.style;
          s.position = 'absolute';
          s.top = '0px';
          s.left = '0px';
          s.margin = 'auto';
          s.width = '100%';
          s.height = '100vh';
          iframe.addEventListener('load', () => {
            iframe.contentWindow.postMessage({ location: JSON.stringify(location), content: r }, '*');
          })
          iframe.src = src;
          document.body.style.overflow = 'hidden';
          document.body.appendChild(iframe);
        })
      });
    })

    break;

  default:
    break;
}
