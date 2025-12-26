const phrases = [
"Je suis",        // FR
"I am",           // EN
"Soy",            // ES
"Ich bin",        // DE
"Sono",           // IT    
"私は",           // JA
"أنا",            // AR
"Mangui toudd"     // Olof
];

const el = document.getElementById("iam");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
const typingSpeed = 90;
const pause = 900;

function type() {
  const current = phrases[phraseIndex];

  if (!deleting) {
    // tape un caractère
    el.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      // pause au bout de la phrase
      setTimeout(() => deleting = true, pause);
    }
  } else {
    // supprime un caractère
    el.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  const speed = deleting ? typingSpeed / 2 : typingSpeed;
  setTimeout(type, speed);
}

// démarre l'animation
type();


// Sélectionne toutes les barres de compétence
const progressBars = document.querySelectorAll(".progress-bar");

// Fonction pour lancer l'animation d'une barre
function animateBar(bar) {
  let maxValue = bar.getAttribute("data-value"); 
  bar.style.width = maxValue + "%";
}

// Fonction pour remettre à zéro (pour réanimer ensuite)
function resetBar(bar) {
  bar.style.width = "0%";
}

// Observer pour détecter quand la section entre dans la vue
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBar(entry.target);// Quand visible → anime
    } else {
      resetBar(entry.target);// Quand on repart → remet à 0
    }
  });
}, { threshold: 0.5 }); // 0.5 = la moitié visible

// On observe chaque barre
progressBars.forEach(bar => observer.observe(bar));



// Validation formulaire Contact

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Empêche l'envoi automatique

  // Récupération des valeurs
  let nom = document.getElementById("nom").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Messages d'erreur
  let nomError = document.getElementById("nomErreur");
  let emailError = document.getElementById("emailErreur");
  let messageError = document.getElementById("messageErreur");
  let successMsg = document.getElementById("successMsg");

  let isValid = true;

  // Vérification du nom
  if(nom === ""){
    nomError.classList.remove("d-none");
    isValid = false;
  }else{
    nomError.classList.add("d-none");
  }

  // Vérification Email
  if(email === "" || !email.includes("@") || !email.includes(".")) {
    emailError.classList.remove("d-none");
    isValid = false;
  }else{
    emailError.classList.add("d-none");
  }

  // Vérification Message
  if(message.length < 3){
    messageError.classList.remove("d-none");
    isValid = false;
  }else{
    messageError.classList.add("d-none");
  }

  // Si tout est OK
  if(isValid) {
    // Construction de l'objet client
    var client = {
      nom: nom,
      email: email,
      message: message, 
      
      // Méthode d’affichage
      affichage: function () {
        alert("Bonjour, je suis " + this.nom + ", vous pouvez me contacter sur " + this.email + " avec le message : \"" + this.message + "\"");
      }
    };
    
    // 1. Afficher l'alerte
    client.affichage();
    
    // 2. Afficher le message de succès visuel
    successMsg.classList.remove("d-none");
    
    // 3. Nettoyer les champs
    document.getElementById("nom").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
    
    // 4. Faire disparaître le message après 3 secondes
    setTimeout(() => {
      successMsg.classList.add("d-none");
    }, 3000);
    
  } else {
    // Si validation échouée, afficher une alerte d'erreur
    alert("Veuillez remplir tous les champs correctement !");
  }
});


// Mode Sombre
const mode_sombre = document.getElementById("darkMode");

// Vérifier si un thème est déjà enregistré dans localStorage
const theme = localStorage.getItem('theme');
if (theme === 'dark') {
  document.body.classList.add('dark-mode');
  mode_sombre.textContent = "☀️ Mode clair";
  // Appliquer l'icône hamburger sombre au chargement
  updateHamburgerIcon(true);
}

mode_sombre.addEventListener("click", () => {
  // Basculer la classe "dark-mode" au body
  const isDarkMode = document.body.classList.toggle("dark-mode");
  
  // Sauvegarder le choix de l'utilisateur
  if (isDarkMode) {
    localStorage.setItem('theme', 'dark');
    mode_sombre.textContent = "☀️ Mode clair";
  } else {
    localStorage.setItem('theme', 'light');
    mode_sombre.textContent = "🌙 Mode sombre";
  }
  
  // Mettre à jour l'icône hamburger
  updateHamburgerIcon(isDarkMode);
});

// Fonction pour mettre à jour l'icône hamburger
function updateHamburgerIcon(isDarkMode) {
  const togglerIcon = document.querySelector('.navbar-toggler-icon');
  if (!togglerIcon) return; // Si l'icône n'existe pas (sur desktop)
  
  if (isDarkMode) {
    // Icône hamburger blanche pour mode sombre
    togglerIcon.style.backgroundImage = "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 0.9)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")";
  } else {
      // Icône hamburger par défaut de Bootstrap (noire)
      togglerIcon.style.backgroundImage = "";
  }
}

// Mettre à jour l'icône hamburger au chargement si nécessaire
document.addEventListener('DOMContentLoaded', function() {
  if (theme === 'dark') {
    updateHamburgerIcon(true);
  }
});

