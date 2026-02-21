const guryaha = [
    {
        title: "Villa Casri ah",
        location: "Muqdisho, Darussalam",
        price: "$150,000",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=60"
    },
    {
        title: "Guri Dabaq ah (Apartment)",
        location: "Hargeisa, Jigjiga Yar",
        price: "$85,000",
        img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=60"
    },
    {
        title: "Ocean View Mansion",
        location: "Garowe, Puntland",
        price: "$210,000",
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=60"
    }
];

const propertyGrid = document.getElementById('propertyGrid');

// Halkan ayaan ka saaray booska (space-ka) magaca function-ka
function sooBandhigGuryaha() {
    // Hubi in propertyGrid uu jiro ka hor intaan wax lagu darin
    if(!propertyGrid) return;

    guryaha.forEach(guri => {
        const card = `
            <div class="card">
                <img src="${guri.img}" class="card-img" alt="${guri.title}">
                <div class="card-info">
                    <h3>${guri.title}</h3>
                    <p>${guri.location}</p>
                    <p class="price">${guri.price}</p>
                </div>
            </div>
        `;
        propertyGrid.innerHTML += card;
    });
}

// Markay boggu soo kacdo shaqada bilow
window.onload = sooBandhigGuryaha;