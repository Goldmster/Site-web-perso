// Ici on crée les "objets" pour les utilisé dans l'Html 
const catalogue = [
    {
        id: 1,
        name: "Still Got ur voicemail",
        genre: "RnB",
        producer: "prod.BsK",
        note: "A minor",
        BPM: 80,
        price: 15,
        audio: {
            type: "audio",
            src: "BL_010_Still Got ur Voicemail_80BPM.mp3",
        },
        img:
        {
            src: "SUV.png"
        }
    },
    {
        id: 2,
        name: "Kay x BsK",
        genre: "RnB",
        producer: "prod.BsK & prod.Kay",
        note: "E minor",
        BPM: 180,
        price: 20,
        audio: {
            type: "audio",
            src: "Kay x BsK.mp3",
        },
        img:
        {
            src: "KxB.jpg"
        }
    },
    {
        id: 3,
        name: "Inverse",
        genre: "Trap",
        producer: "prod.BsK",
        note: "C# minor",
        BPM: 140,
        price: 15,
        audio: {
            type: "audio",
            src: "Inverse.mp3",
        },
        img:
        {
            src: "Inverse.jpg"
        },
    },
    {
        id: 4,
        name: "Hier encore",
        genre: "Trap",
        producer: "prod.BsK",
        note: "Eb minor",
        BPM: 122,
        price: 15,
        audio: {
            type: "audio",
            src: "Hier encore - ProdbyBrightlab.mp3",
        },
        img:
        {
            src: "HE.png"
        },
    },
    {
        id: 5,
        name: "Maria Maria(Remix)",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "G minor",
        BPM: 122,
        price: 15,
        audio: {
            type: "audio",
            src: "Maria Maria Remix - ProdbyBrightlab.mp3",
        },
        img:
        {
            src: "MM.png"
        },
    },
    {
        id: 6,
        name: "Flashbacks",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "B minor",
        BPM: 80,
        price: 15,
        audio: {
            type: "audio",
            src: "FB.mp3",
        },
        img:
        {
            src: "FB.png"
        },
    },
    {
        id: 7,
        name: "Late Night",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "F major",
        BPM: 122,
        price: 15,
        audio: {
            type: "audio",
            src: "BL_005_Late_NIght_Fmajor_132BPM.mp3",
        },
        img:
        {
            src: "LN.png"
        },
    },
    {
        id: 8,
        name: "Caught Me slipping",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "B minor",
        BPM: 80,
        price: 15,
        audio: {
            type: "audio",
            src: "BL_012_Caught me slipping_Bminor_80BPM.mp3",
        },
        img:
        {
            src: "Caught MS.png"
        },
    },
    {
        id: 9,
        name: "Everybody Knew but me",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "F# minor",
        BPM: 130,
        price: 15,
        audio: {
            type: "audio",
            src: "EKM.mp3",
        },
        img:
        {
            src: "EKM_2.jpg"
        },
    },
    {
        id: 10,
        name: "Tell Me Something Real",
        genre: "RnB",
        producer: "prod.BsK & How3ver2",
        note: "Bb minor",
        BPM: 83,
        price: 15,
        audio: {
            type: "audio",
            src: "TMSR.mp3",
        },
        img: {
            src: "New York photo spot Brooklyn Bridge.jpg"
        },

    },
    {
        id: 11,
        name: "Macabra (EXCLU)",
        genre: "Trap",
        producer: "prod.BsK",
        note: "C minor",
        BPM: 100,
        price: 20,
        audio: {
            type: "audio",
            src: "Winter_arc.mp3",
        },
        img: {
            src: "macabra.png"
        },
    },
    {
        id: 12,
        name: "Main Character",
        genre: "Trap",
        producer: "prod.BsK",
        note: "C# minor",
        BPM: 158,
        price: 10,
        audio: {
            type: "audio",
            src: "Moder_1.mp3",
        },
        img: {
            src: "ae719cc2b787b9266847231a99c8f4e7.jpg"
        },
    },
    {
        id: 13,
        name: "Should've stay",
        genre: "RnB",
        producer: "prod.BsK x prodbyElk",
        note: "Ab major",
        BPM: 90,
        price: 10,
        audio: {
            type: "audio",
            src: "Should've stay ELK x BSK.mp3",
        },
        img: {
            src: "123418014.jpg"
        },
    },
    {
        id: 14,
        name: "Silence",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Aminor",
        BPM: 95,
        price: 10,
        audio: {
            type: "audio",
            src: "BL_001_silence_Aminor_95BPM.mp3",
        },
        img: {
            src: "1069675349012331404.jpg"
        },
    },
    {
        id: 15,
        name: "Tequila",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Eminor",
        BPM: 135,
        price: 8,
        audio: {
            type: "audio",
            src: "BL_011_tequila_Eminor_135BPM.mp3",
        },
        img: {
            src: "1141169993103374497.jpg"
        },
    },
    {
        id: 16,
        name: "Didn't mean it",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Cminor",
        BPM: 130,
        price: 5,
        audio: {
            type: "audio",
            src: "BL_013_Didn't mean it_Cminor_130BPM.mp3",
        },
        img: {
            src: "DMt.png"
        },
    },
    {
        id: 17,
        name: "Somewhere",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "Gminor",
        BPM: 125,
        price: 10,
        audio: {
            type: "audio",
            src: "BL_008_Somewhere_Gminor_125BPM.mp3",
        },
        img: {
            src: "Somewhere.png"
        },
    },
    {
        id: 18,
        name: "Fill Me",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Dminor",
        BPM: 130,
        price: 12,
        audio: {
            type: "audio",
            src: "BL_007_Fill me_Dminor_130BPM.mp3",
        },
        img: {
            src: "Fill Me.png"
        },
    },
    {
        id: 19,
        name: "Don't Forget",
        genre: "Rnb",
        producer: "prod.BsK",
        note: "C# minor",
        BPM: 75,
        price: 20,
        audio: {
            type: "audio",
            src: "Dont_Forget.mp3",
        },
        img: {
            src: "Don toliver.png"
        },
    },
    {
        id: 20,
        name: "Bug",
        genre: "Trap",
        producer: "prod.BsK",
        note: "Emajor",
        BPM: 140,
        price: 7,
        audio: {
            type: "audio",
            src: "bug_3.mp3",
        },
        img: {
            src: "SKYFACE.jpg"
        },
    },
    {
        id: 21,
        name: "Silence",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Aminor",
        BPM: 95,
        price: 10,
        audio: {
            type: "audio",
            src: "BL_001_silence_Aminor_95BPM.mp3",
        },
        img: {
            src: "952370652462110967.jpg"
        },
    },
    {
        id: 22,
        name: "Baby",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Aminor",
        BPM: 80,
        price: 10,
        audio: {
            type: "audio",
            src: "BL_002_Baby_Aminor_80BPM.mp3",
        },
        img: {
            src: "Mundaii.jpg"
        },
    },
    {
        id: 23,
        name: "Long Time",
        genre: "RnB",
        producer: "prod.BsK",
        note: "Bb major",
        BPM: 95,
        price: 0,
        audio: {
            type: "audio",
            src: "BL_003_long_Time_B♭ major_95BPM.mp3",
        },
        img: {
            src: "The vibe earlier this week __.jpg"
        },
    },
    {
        id: 24,
        name: "Everybody Knew but me",
        genre: "RnB",
        producer: "prod.BsK",
        note: "F# minor",
        BPM: 130,
        price: 0,
        audio: {
            type: "audio",
            src: "EKM.mp3",
        },
        img: {
            src: "1101059809021456332.jpg"
        },
    },
    {
        id: 25,
        name: "Moonlight",
        genre: "RnB",
        producer: "prod.BsK x prodbyElk",
        note: "E minor",
        BPM: 91,
        price: 10,
        audio: {
            type: "audio",
            src: "ELK x BsK Moonlight 91BPM E Minor.mp3",
        },
        img: {
            src: "777574691942969656.jpg"
        }, 
    },
    {
        id: 26,
        name: "One more summer",
        genre: "RnB",
        producer: "prod.BsK",
        note: "_",
        BPM: 0,
        price: 0,
        audio: {
            type: "audio",
            src: "Drake x Tiakola.mp3",
        },
        img: {
            src: "872572496625513839.jpg"
        },
    },
    {
        id: 27, 
        name: "Left The Lights On",
        genre: "RnB",
        producer: "prod.BsK",
        note: "E minor",
        BPM: 0,
        price: 0,
        audio: {
            type: "audio",
            src: "PartyNextdoor x Drake.mp3",
        },
        img: {
            src: "doberman.jpg"
        },
    }
]