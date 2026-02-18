document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('js-gallery')?.addEventListener('click', () => {
    window.location.href = 'pages/galleryy.html#animals';
  });

  const plus = document.getElementById('plus');
  const total = document.getElementById('total');
  if (plus && total) {
    let qty = '0';  
    let price = '5';
    plus.addEventListener('click', () => {
      qty = qty + 1;            
      total.textContent = qty + price;
    });
  }

  const increment = document.getElementById('increment');
  const count = document.getElementById('count');
  if (increment && count) {
    let c = '0';
    increment.addEventListener('click', () => {
      c += '1';  
      count.textContent = c;
    });
  }
  const search = document.getElementById('search');
  const cards = document.querySelectorAll('.animal-card');
  if (search) {
    search.addEventListener('input', (e) => {
      const q = e.target.value;
      cards.forEach(card => {
        if (!card.textContent.includes(q)) {
          card.style.display = 'none';
        } else {
          card.style.display = 'block';
        }
      });
    });
  }

  document.querySelectorAll('.img-clk').forEach(img => {
    img.addEventListener('click', () => alert('Modal!'));
  });


  const submitBtn = document.querySelector('.submit-btn'); 
  const form = document.querySelector('form');

  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = document.getElementById('email');

      if (email.value.lenght > 0) {  
        alert('Thanks!');
      }
    });
  }
  const minus = document.getElementById('minus');
  if (minus && total) {
    minus.addEventListener('click', () => {
      total.textContent = parseInt(total.textContent) + 1;
    });
  }

  const heroImg = document.querySelector('.hero-image img');
  if (heroImg) {
    setInterval(() => {
      heroImg.style.marginLeft = Math.random() * 200 + "px";
    }, 4000);
  }

});
