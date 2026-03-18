// Données des plats (uniquement images locales)
const plats = [
  { 
    nom: "Riz pilaf", 
    prix: 2500, 
    desc: "Riz parfumé aux épices douces, servi avec une sauce légère.",
    image: "img/1.jpeg"
  },
  { 
    nom: "Roulé au saucisses", 
    prix: 700, 
    desc: "Pâte feuilletée croustillante, saucisse fumée, sauce secrète.",
    image: "img/2.jpeg"
  },
  { 
    nom: "Croissant ordinaire", 
    prix: 300, 
    desc: "Beurré, feuilleté, fait maison – parfait pour une pause gourmande.",
    image: "img/3.jpeg"
  },
  { 
    nom: "Friand viande hachée", 
    prix: 500, 
    desc: "Chausson doré à la viande hachée épicée, prêt à emporter.",
    image: "img/4.jpeg"
  },
  { 
    nom: "Gâteaux en pots", 
    prix: 2000, 
    desc: "Délicieux desserts en pot : chocolat, vanille, fruits.",
    image: "img/5.jpeg"
  },
  { 
    nom: "Gâteau d'anniversaire", 
    prix: "6000+", 
    desc: "À partir de 6000 FCFA, sur mesure (parfum, décoration).",
    image: "img/6.jpeg"
  },
  { 
    nom: "Salade composée", 
    prix: 2500, 
    desc: "Laitue, tomates, concombre, œuf, thon ou poulet, sauce maison.",
    image: "img/7.jpeg"
  },
  { 
    nom: "Salade piémontaise", 
    prix: 4000, 
    desc: "Pommes de terre, cornichons, jambon, œufs, mayonnaise légère.",
    image: "img/8.jpeg"
  },
  { 
    nom: "Salade russe", 
    prix: 4500, 
    desc: "Macédoine de légumes, sauce onctueuse, dés de jambon.",
    image: "img/9.jpeg"
  },
  { 
    nom: "Riz cantonais", 
    prix: 3000, 
    desc: "Riz sauté aux légumes, œufs, petits pois, dés de jambon.",
    image: "img/10.jpeg"
  },
  { 
    nom: "Spaghettis bolognaise", 
    prix: 5000, 
    desc: "Pâtes fraîches, sauce bolognaise maison, parmesan.",
    image: "img/11.jpeg"
  },
  { 
    nom: "Riz au poulet", 
    prix: 3000, 
    desc: "Riz parfumé, morceaux de poulet tendres, oignons, épices douces.",
    image: "img/12.jpeg"
  },
  { 
    nom: "Monyo Akassa + tilapia", 
    prix: 3500, 
    desc: "Spécialité traditionnelle : pâte de maïs fermentée, tilapia braisé.",
    image: "img/13.jpeg"
  },
  { 
    nom: "Pommes sautées", 
    prix: 2000, 
    desc: "Pommes de terre sautées à la poêle, persillade, croustillantes.",
    image: "img/14.jpeg"
  },
  { 
    nom: "Riz ailerons", 
    prix: 2500, 
    desc: "Riz savoureux accompagné d'ailerons de poulet caramélisés.",
    image: "img/15.jpeg"
  }
];

// Génération du menu
const menuGrid = document.getElementById('menu-grid');

plats.forEach(plat => {
  const message = `Bonjour Hermi Food, je voudrais commander ${plat.nom} (${plat.prix} FCFA)`;
  const waLink = `https://wa.me/2290157334876?text=${encodeURIComponent(message)}`;

  const card = document.createElement('div');
  card.className = 'card';

  // Uniquement image locale (pas de fallback)
  card.innerHTML = `
    <div class="card-image">
      <img src="${plat.image}" alt="${plat.nom}">
    </div>
    <div class="card-content">
      <div class="card-header">
        <h3>${plat.nom}</h3>
        <span class="price">${plat.prix} <small>FCFA</small></span>
      </div>
      <p class="card-desc">${plat.desc}</p>
      <a href="${waLink}" class="btn-wa" target="_blank">
        <i class="fab fa-whatsapp"></i> Commander
      </a>
    </div>
  `;

  menuGrid.appendChild(card);
});

// Contrôle du carrousel
function currentSlide(index) {
  const track = document.querySelector('.carousel-track');
  const dots = document.querySelectorAll('.dot');

  track.style.transform = `translateX(-${index * 16.666}%)`;
  track.style.animation = 'none';

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// Ajout des événements aux dots
document.querySelectorAll('.dot').forEach(dot => {
  dot.addEventListener('click', (e) => {
    const index = parseInt(e.target.getAttribute('data-index'), 10);
    currentSlide(index);
  });
});