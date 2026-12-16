// Keep only one chapter outline expanded, including browsers without details[name].
const chapterOutlines = document.querySelectorAll('.chapter-sections');
chapterOutlines.forEach(function (outline) {
    outline.addEventListener('toggle', function () {
        if (!outline.open) return;
        chapterOutlines.forEach(function (other) {
            if (other !== outline) other.open = false;
        });
    });
});
function markCurrentSection() {
    document.querySelectorAll('.chapter-subsections a').forEach(function (link) {
        const target = new URL(link.href);
        if (target.pathname === location.pathname && target.hash === location.hash && location.hash) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}
markCurrentSection();
window.addEventListener('hashchange', markCurrentSection);
const contentsPanel = document.querySelector('.contents-panel');
const compactReader = window.matchMedia('(max-width: 900px)');
function updateContentsLayout() {
    if (contentsPanel) contentsPanel.open = !compactReader.matches;
}
updateContentsLayout();
compactReader.addEventListener('change', updateContentsLayout);
const copyStatus = document.querySelector('#copy-status');
document.querySelectorAll('.copy-code').forEach(function (button) {
    button.addEventListener('click', async function () {
        const code = button.parentElement.querySelector('code').textContent;
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = 'Copied';
            copyStatus.textContent = 'Code copied to clipboard.';
            window.setTimeout(function () { button.textContent = 'Copy'; }, 1800);
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(button.parentElement.querySelector('code'));
            selection.removeAllRanges();
            selection.addRange(range);
            button.textContent = 'Selected';
            copyStatus.textContent = 'Code selected. Use your browser’s Copy command.';
        }
    });
});
const viewer = document.querySelector('#image-viewer');
const largeImage = viewer.querySelector('img');
const closeImage = viewer.querySelector('.close-image');
const originalImage = viewer.querySelector('.open-original');
const zoomImage = viewer.querySelector('.zoom-image');
const imageStatus = viewer.querySelector('.image-status');
let imageTrigger;
let actualSize = false;
function setImageSize() {
    largeImage.style.width = actualSize ? largeImage.naturalWidth + 'px' : 'calc(100% - 20px)';
    zoomImage.textContent = actualSize ? 'Fit to window' : 'Actual size';
}
largeImage.addEventListener('load', function () {
    imageStatus.hidden = true;
    largeImage.hidden = false;
    zoomImage.disabled = false;
    setImageSize();
});
largeImage.addEventListener('error', function () {
    largeImage.hidden = true;
    imageStatus.hidden = false;
    imageStatus.textContent = 'The illustration could not be loaded. Try opening the original image.';
});
function openImage(image, event) {
    if (!viewer.showModal) return;
    event.preventDefault();
    imageTrigger = image.closest('a') || image;
    actualSize = false;
    zoomImage.disabled = true;
    zoomImage.textContent = 'Actual size';
    imageStatus.textContent = 'Loading illustration…';
    imageStatus.hidden = false;
    largeImage.hidden = true;
    originalImage.href = image.currentSrc || image.src;
    largeImage.alt = image.alt;
    largeImage.src = originalImage.href;
    viewer.showModal();
    viewer.scrollTop = 0;
    viewer.scrollLeft = 0;
    // A previously loaded source may be available immediately from the cache.
    if (largeImage.complete && largeImage.naturalWidth) {
        imageStatus.hidden = true;
        largeImage.hidden = false;
        zoomImage.disabled = false;
        setImageSize();
    }
}
document.querySelectorAll('.lesson-content img').forEach(function (image) {
    image.addEventListener('click', function (event) { openImage(image, event); });
    if (!image.closest('a')) {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', 'Enlarge illustration: ' + image.alt);
        image.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') openImage(image, event);
        });
    } else {
        image.parentElement.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') openImage(image, event);
        });
    }
});
zoomImage.addEventListener('click', function () {
    actualSize = !actualSize;
    setImageSize();
});
closeImage.addEventListener('click', function () { viewer.close(); });
viewer.addEventListener('close', function () {
    if (imageTrigger) imageTrigger.focus({preventScroll:true});
});
viewer.addEventListener('click', function (event) {
    if (event.target === viewer) {
        const bounds = viewer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
});
