// Carousel Auto Switch
const banners = ["banner1.jpg", "banner2.jpg", "banner3.jpg"];
let index = 0;

setInterval(() => {
  index = (index + 1) % banners.length;
  document.getElementById("banner1").src = banners[index];
  document.getElementById("banner2").src = banners[(index + 1) % banners.length];
}, 3000);

// View All Categories Toggle
document.getElementById('viewAllBtn').addEventListener('click', () => {
  document.getElementById('moreCategories').classList.toggle('hidden');
});
   