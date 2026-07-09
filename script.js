// Replace these values with your actual RapidAPI details from your dashboard
const RAPIDAPI_KEY = "7512c14d99msha0e89128a6516a6p1acca4jsn4bc19a9a6d4a";
const RAPIDAPI_HOST = "spotify-downloader9.p.rapidapi.com"; 

document.getElementById('downloadForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const spotifyUrl = document.getElementById('spotifyUrl').value.trim();
    const submitBtn = document.getElementById('submitBtn');
    const resultCard = document.getElementById('resultCard');

    // 1. Basic URL verification
    if (!spotifyUrl.includes("open.spotify.com/track/")) {
        alert("Error: Please provide a valid Spotify Track link.");
        return;
    }

    // UI Feedback state
    submitBtn.textContent = "Fetching audio...";
    submitBtn.disabled = true;
    resultCard.classList.add('hidden');


    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': RAPIDAPI_KEY,
            'x-rapidapi-host': RAPIDAPI_HOST,
            'Content-Type': 'application/json'
        },
    };

    try {
        const targetUrl = `https://${RAPIDAPI_HOST}/downloadSong?songId=${encodeURIComponent(spotifyUrl)}`
        const response = await fetch(targetUrl, options);
        console.log(response)
        if (!response.ok) {
            throw new Error(`Server returned status code: ${response.status}`);
        }

        const res = await response.json();

        // Check if the API response structure failed or values are missing
        if (!res.success || !res.data) {
            throw new Error("Failed to process the song link. Check if the link is active.");
        }


        document.getElementById('trackCover').src = res.data.cover;
        document.getElementById('trackTitle').textContent = res.data.title;
        document.getElementById('trackArtist').textContent = res.data.artist;
        
        const downloadLink = document.getElementById('downloadLink');
        downloadLink.href = res.data.downloadLink; // Direct audio download target
        
        // Reveal the result element card
        resultCard.classList.remove('hidden');
        alert("Success: Song metadata and download link retrieved!");

    } catch (error) {
        // 3. Error handling with system alert popup
        console.error("Downloader Error:", error);
        alert(`Failed to fetch song. Error: ${error.message}`);
    } finally {
        // Re-enable button state
        submitBtn.textContent = "Fetch Download Link";
        submitBtn.disabled = false;
    }
});