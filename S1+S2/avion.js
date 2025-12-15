async function getPlanesAboveRomania() {
    const url = "https://opensky-network.org/api/states/all";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("HTTP Error " + response.status);
        }

        const data = await response.json();
        const planes = data.states;

        
        const planesAboveRomania = planes.filter(p => {
            const lat = p[6];
            const lon = p[5];
            return lat >= 43 && lat <= 49 && lon >= 20 && lon <= 30;
        });

        console.log(`Avioane deasupra României: ${planesAboveRomania.length}`);
        console.log(planesAboveRomania.map(p => p[1])); // codurile zborurilor
    } catch (err) {
        console.error("Eroare:", err.message);
    }
}

getPlanesAboveRomania();
