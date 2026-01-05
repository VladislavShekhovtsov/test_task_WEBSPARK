const posts = Array.from(document.querySelectorAll('.post'));
const postsContainer = document.getElementById('posts');
const loadMoreBtn = document.getElementById('loadMore');
const viewButtons = document.querySelectorAll('.view-switch button');

let visibleCount = 8;
const STEP = 4;
let fromDate = null;
let toDate = null;

/* initial render */
function updateVisibility() {
  let shown = 0;

  posts.forEach(post => {
    const postDate = new Date(post.dataset.date);
    let allowed = true;

    if (fromDate && postDate < fromDate) allowed = false;
    if (toDate && postDate > toDate) allowed = false;

    if (allowed && shown < visibleCount) {
      post.classList.add('is-visible');
      shown++;
    } else {
      post.classList.remove('is-visible');
    }
  });

  const filteredCount = posts.filter(p => {
    const d = new Date(p.dataset.date);
    if (fromDate && d < fromDate) return false;
    if (toDate && d > toDate) return false;
    return true;
  }).length;

  loadMoreBtn.style.display = shown < filteredCount ? 'block' : 'none';
}

updateVisibility();

/* load more */
loadMoreBtn.addEventListener('click', () => {
  visibleCount += STEP;
  updateVisibility();
});

/* view switch */
viewButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    viewButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    postsContainer.classList.toggle('posts--list', btn.dataset.view === 'grid');
    postsContainer.classList.toggle('posts--grid', btn.dataset.view === 'list');
  });
});

/* datepicker */
const clearButtons = document.querySelectorAll('.clear');

const fromPicker = flatpickr('#dateFrom', {
  dateFormat: 'Y-m-d',
  disableMobile: true,
  onChange: ([date]) => {
    fromDate = date;
    visibleCount = 8;
    updateVisibility();
  }
});

const toPicker = flatpickr('#dateTo', {
  dateFormat: 'Y-m-d',
  onChange: ([date]) => {
    toDate = date;
    visibleCount = 8;
    updateVisibility();
  }
});

/* clear buttons */
clearButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.clear === 'from') {
      fromPicker.clear();
      fromDate = null;
    }

    if (btn.dataset.clear === 'to') {
      toPicker.clear();
      toDate = null;
    }

    visibleCount = 8;
    updateVisibility();
  });
});



const mq = window.matchMedia('(max-width: 659px)');

function handlePostsView(e) {
  const postsContainer = document.getElementById('posts');
  if (!postsContainer) return;

  if (e.matches) {
    postsContainer.classList.remove('posts--list');
    postsContainer.classList.add('posts--grid');
  } else {
    postsContainer.classList.remove('posts--grid');
    postsContainer.classList.add('posts--list');
  }
}

// initial check
handlePostsView(mq);

// listen only breakpoint change
mq.addEventListener('change', handlePostsView);

