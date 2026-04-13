document.addEventListener('DOMContentLoaded', function () {
  const details = document.querySelectorAll('.news-detail');
  const thumbs = document.querySelectorAll('.news-thumb');

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const targetId = thumb.dataset.target;
      const target = document.getElementById(targetId);
      const isActive = target.classList.contains('active');

      details.forEach((detail) => detail.classList.remove('active'));

      if (!isActive) {
        target.classList.add('active');
      }
    });
  });
});
