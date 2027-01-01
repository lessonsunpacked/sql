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
if (viewer) {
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

}

// Enhance existing textbook links. Without JavaScript the original links still work.
function installVideoCards() {
    // Durations follow the published recordings in the instructor guide.
    const videos = new Map([
        ["1M4Kqr2reKM", ["Part 1", "VS Code & Extensions (macOS)", "9:28"]],
        ["DuLfHsZeRUA", ["Part 2", "MySQL Server & SQLTools (macOS)", "19:42"]],
        ["PDLy0G4B-9s", ["Part 3", "Lakeview Database Setup (macOS)", "18:50"]],
        ["7qm4-qaAJNI", ["Part 1", "VS Code & Extensions (Windows)", "11:53"]],
        ["J5Kd6zNKzhE", ["Part 2", "MySQL Server & SQLTools (Windows)", "23:46"]],
        ["vWeBzEa4_dI", ["Part 3", "Lakeview Database Setup (Windows)", "19:44"]],
        ["a4U-25ThPYI", ["Lecture", "Introduction to Relational Databases", "14:53"]],
        ["EjgSS14mV54", ["Lecture", "Database Design", "41:48"]],
        ["T4g04m0BKDg", ["Lecture", "Exploring the Lakeview Database", "23:00"]],
        ["oB5JRs4cqbk", ["Lecture", "Creating and Managing Tables", "11:58"]],
        ["aHQNG-YLwFo", ["Lecture", "Retrieving, Filtering, and Sorting Data", "13:32"]],
        ["YCp3SpbEe3I", ["Lecture", "Aggregate Functions and Grouping", "13:00"]],
        ["n666OhKzLt0", ["Lecture", "Joining Related Tables", "18:33"]],
        ["yl-QgH10d7g", ["Lecture", "Subqueries and Set Operations", "11:19"]],
        ["G6YwxlnKQBw", ["Lecture", "Transactions and Data Integrity", "10:13"]],
        ["PKZ6CViXU_M", ["Lecture", "Views, Indexes, and Database Objects", "9:50"]],
        ["8l-5CIH_nu0", ["Lecture", "Database Security and User Permissions", "10:26"]],
        ["6NtAwB5J5rU", ["Lecture", "SQL Functions, Stored Procedures, and Triggers", "13:48"]],
        ["2_uhOHtisEY", ["Lab video", "Inside the Chinook Database", "2:57"]],
        ["9puV9hHWb4E", ["Supplement", "Database Systems", "9:53"]],
        ["_yja3nX6m9c", ["Supplement", "MySQL Data Types", "16:37"]],
        ["37GuVKKFAqE", ["Project video", "Inside the Sakila Database", "4:18"]],
    ]);
    let active;
    for (const link of document.querySelectorAll('.lesson-content a[href]')) {
        const url = new URL(link.href);
        const id = url.searchParams.get('v') || url.pathname.split('/').pop();
        if (!videos.has(id)) continue;
        const [kind, title, duration] = videos.get(id);
        const local = id.endsWith('.mp4');
        const item = link.closest('.chapter-resources li');
        const paragraph = link.closest('p');
        if (!item && !paragraph) continue;
        const card = document.createElement('details');
        card.className = 'video-card';
        card.innerHTML = '<summary><svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="currentColor"/><path fill="white" d="M11 8.5v11l9-5.5z"/></svg><span></span><b></b><small></small></summary><div class="video-view"></div>';
        card.querySelector('span').textContent = kind;
        const platform = title.match(/\((macOS|Windows)\)$/);
        card.querySelector('b').textContent = title;
        card.querySelector('summary').setAttribute('aria-label', title + ' · ' + duration);
        card.querySelector('small').textContent = duration;
        const view = card.querySelector('.video-view');
        if (item) {
            item.classList.add('video-item');
            item.replaceChildren(card);
            item.parentElement.parentElement.classList.add('video-group');
        } else {
            // Keep lesson and lab instructions readable with the player closed.
            if (kind === 'Lab video' || kind === 'Project video') {
                link.replaceWith('the video below');
            } else {
                link.replaceWith('Watch the video below');
            }
            paragraph.after(card);
        }
        const step = item?.closest('.setup-step');
        if (step && platform) {
            card.querySelector('b').textContent = 'Watch Video';
            view.id = 'player-' + id;
            card.querySelector('summary').setAttribute('aria-controls', view.id);
            const media = item.closest('.platform-media');
            if (media) media.after(view);
            else step.append(view);
        }
        const transcript = document.getElementById('transcript-' + id);
        if (transcript) card.after(transcript.content.cloneNode(true));
        if (local) {
            link.textContent = 'Open video file';
            link.setAttribute('aria-label', link.textContent + ' — ' + title);
            link.target = '_blank';
            link.rel = 'noopener';
            view.append(link);
        }
        card.addEventListener('toggle', () => {
            if (!card.open) {
                view.querySelector('iframe,video')?.remove();
                if (active === card) active = null;
                return;
            }
            if (active && active !== card) active.open = false;
            active = card;
            const player = document.createElement(local ? 'video' : 'iframe');
            player.title = title;
            if (local) {
                player.controls = true;
                player.playsInline = true;
                player.preload = 'metadata';
                player.src = link.href;
            } else {
                player.allowFullscreen = true;
                player.allow = 'encrypted-media; picture-in-picture';
                player.referrerPolicy = 'strict-origin-when-cross-origin';
                player.src = 'https://www.youtube-nocookie.com/embed/' + id;
            }
            view.prepend(player);
        });
    }
}
installVideoCards();
