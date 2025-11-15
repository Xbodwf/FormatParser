window.addEventListener('message', function (e) {
    e = e.data || { location: location, content: '这里似乎一片荒芜~' }
    try {
        document.querySelector('code').innerHTML = e['content'];
        hljs.highlightAll();
        hljs.initLineNumbersOnLoad();
    } catch(e) {
        document.querySelector('code').textContent = 'Failed to load url:\n' + JSON.parse(e['location'])['href'] + '\n\nMessage:\n' + e.message;
    }
})