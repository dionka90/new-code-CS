// Funktion för att uppdatera lastbilens plats
function updateTruckLocation() {
    const locationElement = document.getElementById('currentLocation');
    // En array med simulerade platser i Weligama
    const locations = [
        "Just nu: **Näsan av Weligama Bay**, nära surfskolan.",
        "Just nu: **Main Street**, mitt emot det gamla postkontoret.",
        "Just nu: **Mirissa Beach Road**, vid vändpunkten (kommer snart!)",
        "Just nu: **Parkerad vid Fisherman's Harbour** (perfekt solnedgångsvy!)"
    ];

    // Välj en slumpmässig plats
    const randomIndex = Math.floor(Math.random() * locations.length);
    locationElement.innerHTML = locations[randomIndex];
}

// Hantera klick på CTA-knappen
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('ctaButton');

    // Ladda platsen när sidan laddas
    updateTruckLocation();

    // Lägg till eventlyssnare på knappen
    ctaButton.addEventListener('click', () => {
        // Scrolla mjukt till Platssektionen
        document.getElementById('location').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Simulerar att platsen uppdateras igen vid klick
        alert("Fantastiskt val! Kolla platsen nedan. Ses snart!");
        updateTruckLocation(); 
    });
});