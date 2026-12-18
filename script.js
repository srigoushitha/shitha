
// SONG PLAYER

const audioPlayer = document.getElementById("audioPlayer");
const playButtons = document.querySelectorAll(".play-btn");
const nowPlaying = document.getElementById("nowPlaying");

playButtons.forEach(button => {

    button.addEventListener("click", function () {

        const songFile = this.getAttribute("data-song");
        const songName = this.parentElement.querySelector("h3").textContent;

        // If the same song is playing, pause it
        if (audioPlayer.src.endsWith(songFile) &&
            !audioPlayer.paused) {

            audioPlayer.pause();
            this.textContent = "▶ Play";
            nowPlaying.textContent = "Paused: " + songName;
            return;
        }

        // Play selected song
        audioPlayer.src = songFile;
        audioPlayer.load();

        audioPlayer.play()
            .then(() => {
                nowPlaying.textContent = "Now Playing: " + songName;

                playButtons.forEach(btn => {
                    btn.textContent = "▶ Play";
                });

                this.textContent = "⏸ Playing";
            })
            .catch(() => {
                nowPlaying.textContent =
                    "Audio file not found. Please add the MP3 file.";
            });

    });

});

// Reset button when audio ends
audioPlayer.addEventListener("ended", () => {
    playButtons.forEach(button => {
        button.textContent = "▶ Play";
    });

    nowPlaying.textContent = "Song finished!";
});

// SONG SEARCH

const searchInput = document.getElementById("searchSong");

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    document.querySelectorAll(".song-card").forEach(card => {

        const songName = card.textContent.toLowerCase();

        card.style.display =
            songName.includes(searchValue) ? "block" : "none";

    });

});

// FAN CLUB REGISTRATION

const fanForm = document.getElementById("fanForm");
const successMessage = document.getElementById("successMessage");

fanForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    successMessage.textContent =
        "Thank you " + name +
        "! Your Fan Club registration is successful.";

    fanForm.reset();

});
