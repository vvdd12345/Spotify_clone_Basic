console.log("Let's Start JavaScript ");

let currentSong = new Audio();
let songs;
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0){
        
        return "00:00";
    }
    seconds = Math.floor(seconds); // Ensure whole number
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}/${String(secs).padStart(2, '0')}`;
}


async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/songs/")[1])
        }
    }
    return songs
}


const playMusic = (track, pause = false) => {
    // let audio = new Audio("/songs/" + track)
    currentSong.src = "/songs/" + track

    if (!pause) {
        currentSong.play();
        play.src = "/assets/pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"
}

async function main() {

    //getting the list of all songs
 songs = await getSongs();
    playMusic(songs[0], true)
    //Show all the songs in the playlists
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li><img class="invert" src="/assets/music.svg" alt="">
                        <div class="songInfo">
                            <div>${song.replaceAll("%20", " ")}</div>
                            <div>Vitthal</div>   
                        </div>
                        <div class="playnow">
                            <span>Play now</span>   
                            <img class="invert" src="assets/play.svg" alt="">
                        </div></li>`
    }


    //Attach an event listener to each songs    
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector('.songInfo').firstElementChild.innerHTML)
            playMusic(e.querySelector('.songInfo').firstElementChild.innerHTML.trim())

        })

    })

    //Attach an event listener to play, Previous and Next

    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            play.src = "/assets/pause.svg"
        }
        else {
            currentSong.pause()
            play.src = "/assets/play.svg"

        }
    })

    //Listen to timeupdate event    
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)} : ${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    })

    //Listen to click event on progress bar
    document.querySelector(".seekBar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });

    // Add event listener to hamburger menu
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    })
    // Add event listener to close menu
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    })

    // Add an event listener to previous and next
    previous.addEventListener("click", () => { 
        currentSong.pause()
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if((index-1) >=length){
            playMusic(songs[index-1])
        }
        
    })
    next.addEventListener("click", () => {  
        currentSong.pause()
        console.log('next clicked');
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
       
        if((index+1) < songs.length-1){
            playMusic(songs[index+1])
        }
        
    })


}
main();