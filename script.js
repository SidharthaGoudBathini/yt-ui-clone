
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});

// Category active toggle
const categoryButtons = document.querySelectorAll('.categories button');

categoryButtons.forEach(button => {

  button.addEventListener('click', () => {

    categoryButtons.forEach(btn => {
      btn.classList.remove('active-cat');
    });

    button.classList.add('active-cat');

  });

});

// Video hover effect
const videos = document.querySelectorAll('.video-card');

videos.forEach(video => {

  video.addEventListener('mouseenter', () => {
    video.style.opacity = '0.9';
  });

  video.addEventListener('mouseleave', () => {
    video.style.opacity = '1';
  });

});
