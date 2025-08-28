let nohas=[
    {
        name:'Ana Zawar Hussain Ibn Ali',
        artist:'Nadeem Sarwar',
        audio:'assets/ana-zawar.mp3'
    },
    {
        name:'Maula Madine wale',
        artist:'Nadeem Sarwar',
        audio:'assets/maula-madine-wale.mp3'
    },
    {
        name:'Jannat hai Karbala',
        artist:'Nadeem Sarwar',
        audio:'assets/jannat-hai-karbala.mp3'
    },
    {
        name:'SalamUllah',
        artist:'Nadeem Sarwar',
        audio:'assets/salam-ullah.mp3'
    },
    {
        name:'Ab mjhy koi Sakina nahi kehta',
        artist:'Nadeem Sarwar',
        audio:'assets/ab-mjhy-koi-sakina.mp3'
    },
    {
        name:'Live Like Ali',
        artist:'Nadeem Sarwar',
        audio:'assets/live-like-ali.mp3'
    },
    {
        name:'Zinda rahe Hussain tera gham',
        artist:'Nadeem Sarwar',
        audio:'assets/zinda-rahe-hussain-tera-gham.mp3'
    },
    {
        name:'O Hussain O Hassan',
        artist:'Nadeem Sarwar',
        audio:'assets/OHussain-Ohassan.mp3'
    },
]

let audio=document.getElementById('audioId')
let source=audio.querySelector('source');
console.log(source.getAttribute('src').split('/')[1].split('-').join(' ').replace('.mp3',''))

let playButton=document.querySelector('.right');
let prevButton=document.querySelector('.left-arrow');
let nextButton=document.querySelector('.right-arrow');
let nohaName=document.getElementById('noha-name');
let progressBar=document.getElementById('progress-bar');
let volumeSlider=document.getElementById('volume-slider');
let muteToggle=document.getElementById('mute-toggle');
var isPlaying=false;
var nohaIndex=0;
let previousVolume=0;


audio.ontimeupdate=()=>{
    progressBar.max=audio.duration;
    progressBar.value=audio.currentTime
}

volumeSlider.addEventListener('input',()=>{
    audio.volume=volumeSlider.value;
 

    audio.volume==0 ? `${muteToggle.innerHTML='<i class="fa-solid fa-volume-xmark"></i>'}` :
    `${muteToggle.innerHTML='<i class="fa-solid fa-volume-high"></i>'}`
})

muteToggle.addEventListener('click',()=>{
  if(audio.volume>0){
    previousVolume=audio.volume;
    audio.volume=0;
    volumeSlider.value=0;
    muteToggle.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';
  }else{
    audio.volume=previousVolume;
    volumeSlider.value=audio.volume;
    muteToggle.innerHTML='<i class="fa-solid fa-volume-high"></i>'
  }
 
})


progressBar.addEventListener("input", () => {
    audio.currentTime = progressBar.value;
});
const playNoha=()=>{
    audio.play();
    playButton.innerHTML=`<i class="fa-solid fa-circle-pause"></i>`
    isPlaying=true;
}

const pauseNoha=()=>{
    audio.pause();
    playButton.innerHTML=`<i class="fa-solid fa-circle-play"></i>`
    isPlaying=false;
}


playButton.addEventListener('click',()=>{
 isPlaying ? `${pauseNoha()}` : `${playNoha()}`
})

nextButton.addEventListener('click',()=>{
    nohaIndex===nohas.length-1 ? nohaIndex=0 : nohaIndex++;
    loadNoha(nohaIndex)
})

prevButton.addEventListener('click',()=>{
    nohaIndex===0 ? nohaIndex=nohas.length-1 : nohaIndex--;
    loadNoha(nohaIndex)
})

const loadNoha=(index)=>{
    pauseNoha();
    audio.src=`${nohas[index].audio}`
    nohaName.innerText=nohas[index].name

}


