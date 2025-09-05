document.addEventListener('DOMContentLoaded', () => {
    // Objeto con datos de los personajes
    const charactersData = {
        leon: {
            name: "Leon S. Kennedy",
            bio: "Leon es un oficial de policía novato en Raccoon City que se convierte en un agente del gobierno. Es conocido por su habilidad en combate y su ingenio. Su historia se centra en la lucha contra el bioterrorismo y la búsqueda de la verdad detrás de los brotes virales.",
            games: ["Resident Evil 2", "Resident Evil 4", "Resident Evil 6"],
            image: "https://i.pinimg.com/736x/54/12/b1/5412b1a1aac1331fc7a5087083b348ca.jpg"
        },
        jill: {
            name: "Jill Valentine",
            bio: "Jill es una ex miembro del equipo S.T.A.R.S. de Raccoon City. Es una de las protagonistas originales de la saga, conocida por su valentía y resistencia. Su historia está ligada a los inicios de Umbrella y su persecución por la temible arma biológica 'Nemesis'.",
            games: ["Resident Evil", "Resident Evil 3: Nemesis", "Resident Evil 5"],
            image: "https://i.pinimg.com/736x/e0/cc/24/e0cc243d4a2db832ab9fbc2e8c3be750.jpg"
        },
        chris: {
            name: "Chris Redfield",
            bio: "Chris es un miembro del equipo S.T.A.R.S. y uno de los fundadores de la Alianza de Evaluación de Seguridad del Bioterrorismo (BSAA). Es conocido por su fuerza física y su determinación inquebrantable. Su lucha contra el bioterrorismo es una de las tramas principales de la saga.",
            games: ["Resident Evil", "Resident Evil 5", "Resident Evil 6", "Resident Evil 7"],
            image: "https://i.pinimg.com/736x/84/4d/29/844d29fd97b8fec611488cbaedc44419.jpg"
        },
        ada: {
            name: "Ada Wong",
            bio: "Ada es una enigmática espía con una agenda propia, a menudo en conflicto con los protagonistas. Su verdadera lealtad es un misterio constante. Utiliza su ingenio y habilidades de combate para manipular situaciones y obtener lo que quiere.",
            games: ["Resident Evil 2", "Resident Evil 4", "Resident Evil 6"],
            image: "https://i.pinimg.com/736x/35/86/d5/3586d5b3dbc6921fbdbdedabd4cee0e9.jpg"
        }
    };

    // Funcionalidad del Modal
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modal-body");
    const closeButton = document.querySelector(".close-button");
    const characterCards = document.querySelectorAll(".character-card");

    characterCards.forEach(card => {
        card.addEventListener("click", () => {
            const characterId = card.dataset.characterId;
            const character = charactersData[characterId];
            
            if (character) {
                // Rellenar el modal con la información del personaje
                modalBody.innerHTML = `
                    <div class="modal-header">
                        <img src="${character.image}" alt="${character.name}" class="modal-image">
                        <h2>${character.name}</h2>
                    </div>
                    <div class="modal-details">
                        <p>${character.bio}</p>
                        <h3>Juegos destacados:</h3>
                        <ul>
                            ${character.games.map(game => `<li>${game}</li>`).join('')}
                        </ul>
                    </div>
                `;
                modal.style.display = "block";
            }
        });
    });

    closeButton.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    // Añadir efectos de desplazamiento
    const sections = document.querySelectorAll(".section");

    const options = {
        root: null,
        threshold: 0.25,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
                entry.target.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = "translateY(50px)";
        observer.observe(section);
    });
});