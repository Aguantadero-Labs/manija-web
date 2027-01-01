// Counts visits with Google Analytics: this sets up what Google's tag, loaded
// after it, reads. A file of its own and not a script written into the
// page, so that the pages can refuse every script written into them.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-9V03079J6Y');
