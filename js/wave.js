// Kick off the fetch for Cadenza.mp4 / CadenzaStroke.mp4 immediately —
// before any of the (much larger, in aggregate) audio/video preloading
// further down this file. These two videos are the very first thing the
// user sees, so their request needs to be first in line on the network,
// not queued behind dozens of technique/drone/groove sounds and diamond
// animations that may not even be needed this session. The rest of
// this element's setup (styling, clip mask, event listeners, DOM
// attachment) still happens further down, where it always has.
const cadenzaVideo = document.createElement("video");
cadenzaVideo.src = "assets/ani/Cadenza.mp4";
cadenzaVideo.preload = "auto";

const cadenzaStrokeVideo = document.createElement("video");
cadenzaStrokeVideo.src = "assets/ani/CadenzaStroke.mp4";
cadenzaStrokeVideo.preload = "auto";

const singleNoteAni = "assets/ani/Square.mp4";
const singleNoteHitAnis = [
  "assets/ani/littlediamond/C.mp4",
  "assets/ani/littlediamond/Csharp.mp4",
  "assets/ani/littlediamond/D.mp4",
  "assets/ani/littlediamond/Eb.mp4",
  "assets/ani/littlediamond/E.mp4",
  "assets/ani/littlediamond/F.mp4",
  "assets/ani/littlediamond/Fsharp.mp4",
  "assets/ani/littlediamond/G.mp4",
  "assets/ani/littlediamond/Gsharp.mp4",
  "assets/ani/littlediamond/A.mp4",
  "assets/ani/littlediamond/Bb.mp4",
  "assets/ani/littlediamond/B.mp4"
];
const techniques = [
  {
    ani: "assets/ani/cali/MajorScaleAscending.mp4",
    sounds: [
      "assets/sounds/cali/MajorScaleAscending(C).mp3",
      "assets/sounds/cali/MajorScaleAscending(Csharp).mp3",
      "assets/sounds/cali/MajorScaleAscending(D).mp3",
      "assets/sounds/cali/MajorScaleAscending(Eb).mp3",
      "assets/sounds/cali/MajorScaleAscending(E).mp3",
      "assets/sounds/cali/MajorScaleAscending(F).mp3",
      "assets/sounds/cali/MajorScaleAscending(Fsharp).mp3",
      "assets/sounds/cali/MajorScaleAscending(G).mp3",
      "assets/sounds/cali/MajorScaleAscending(Gsharp).mp3",
      "assets/sounds/cali/MajorScaleAscending(A).mp3",
      "assets/sounds/cali/MajorScaleAscending(Bb).mp3",
      "assets/sounds/cali/MajorScaleAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorScaleAscending.mp4",
    sounds: [
      "assets/sounds/cali/MinorScaleAscending(C).mp3",
      "assets/sounds/cali/MinorScaleAscending(Csharp).mp3",
      "assets/sounds/cali/MinorScaleAscending(D).mp3",
      "assets/sounds/cali/MinorScaleAscending(Eb).mp3",
      "assets/sounds/cali/MinorScaleAscending(E).mp3",
      "assets/sounds/cali/MinorScaleAscending(F).mp3",
      "assets/sounds/cali/MinorScaleAscending(Fsharp).mp3",
      "assets/sounds/cali/MinorScaleAscending(G).mp3",
      "assets/sounds/cali/MinorScaleAscending(Gsharp).mp3",
      "assets/sounds/cali/MinorScaleAscending(A).mp3",
      "assets/sounds/cali/MinorScaleAscending(Bb).mp3",
      "assets/sounds/cali/MinorScaleAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MajorOctaveAscending.mp4",
    sounds: [
      "assets/sounds/cali/MajorOctaveAscending(C).mp3",
      "assets/sounds/cali/MajorOctaveAscending(Csharp).mp3",
      "assets/sounds/cali/MajorOctaveAscending(D).mp3",
      "assets/sounds/cali/MajorOctaveAscending(Eb).mp3",
      "assets/sounds/cali/MajorOctaveAscending(E).mp3",
      "assets/sounds/cali/MajorOctaveAscending(F).mp3",
      "assets/sounds/cali/MajorOctaveAscending(Fsharp).mp3",
      "assets/sounds/cali/MajorOctaveAscending(G).mp3",
      "assets/sounds/cali/MajorOctaveAscending(Gsharp).mp3",
      "assets/sounds/cali/MajorOctaveAscending(A).mp3",
      "assets/sounds/cali/MajorOctaveAscending(Bb).mp3",
      "assets/sounds/cali/MajorOctaveAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorOctaveAscending.mp4",
    sounds: [
      "assets/sounds/cali/MinorOctaveAscending(C).mp3",
      "assets/sounds/cali/MinorOctaveAscending(Csharp).mp3",
      "assets/sounds/cali/MinorOctaveAscending(D).mp3",
      "assets/sounds/cali/MinorOctaveAscending(Eb).mp3",
      "assets/sounds/cali/MinorOctaveAscending(E).mp3",
      "assets/sounds/cali/MinorOctaveAscending(F).mp3",
      "assets/sounds/cali/MinorOctaveAscending(Fsharp).mp3",
      "assets/sounds/cali/MinorOctaveAscending(G).mp3",
      "assets/sounds/cali/MinorOctaveAscending(Gsharp).mp3",
      "assets/sounds/cali/MinorOctaveAscending(A).mp3",
      "assets/sounds/cali/MinorOctaveAscending(Bb).mp3",
      "assets/sounds/cali/MinorOctaveAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MajorScaleDescending.mp4",
    sounds: [
      "assets/sounds/cali/MajorScaleDescending(C).mp3",
      "assets/sounds/cali/MajorScaleDescending(Csharp).mp3",
      "assets/sounds/cali/MajorScaleDescending(D).mp3",
      "assets/sounds/cali/MajorScaleDescending(Eb).mp3",
      "assets/sounds/cali/MajorScaleDescending(E).mp3",
      "assets/sounds/cali/MajorScaleDescending(F).mp3",
      "assets/sounds/cali/MajorScaleDescending(Fsharp).mp3",
      "assets/sounds/cali/MajorScaleDescending(G).mp3",
      "assets/sounds/cali/MajorScaleDescending(Gsharp).mp3",
      "assets/sounds/cali/MajorScaleDescending(A).mp3",
      "assets/sounds/cali/MajorScaleDescending(Bb).mp3",
      "assets/sounds/cali/MajorScaleDescending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorScaleDescending.mp4",
    sounds: [
      "assets/sounds/cali/MinorScaleDescending(C).mp3",
      "assets/sounds/cali/MinorScaleDescending(Csharp).mp3",
      "assets/sounds/cali/MinorScaleDescending(D).mp3",
      "assets/sounds/cali/MinorScaleDescending(Eb).mp3",
      "assets/sounds/cali/MinorScaleDescending(E).mp3",
      "assets/sounds/cali/MinorScaleDescending(F).mp3",
      "assets/sounds/cali/MinorScaleDescending(Fsharp).mp3",
      "assets/sounds/cali/MinorScaleDescending(G).mp3",
      "assets/sounds/cali/MinorScaleDescending(Gsharp).mp3",
      "assets/sounds/cali/MinorScaleDescending(A).mp3",
      "assets/sounds/cali/MinorScaleDescending(Bb).mp3",
      "assets/sounds/cali/MinorScaleDescending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MajorThirdAscending.mp4",
    sounds: [
      "assets/sounds/cali/MajorThirdAscending(C).mp3",
      "assets/sounds/cali/MajorThirdAscending(Csharp).mp3",
      "assets/sounds/cali/MajorThirdAscending(D).mp3",
      "assets/sounds/cali/MajorThirdAscending(Eb).mp3",
      "assets/sounds/cali/MajorThirdAscending(E).mp3",
      "assets/sounds/cali/MajorThirdAscending(F).mp3",
      "assets/sounds/cali/MajorThirdAscending(Fsharp).mp3",
      "assets/sounds/cali/MajorThirdAscending(G).mp3",
      "assets/sounds/cali/MajorThirdAscending(Gsharp).mp3",
      "assets/sounds/cali/MajorThirdAscending(A).mp3",
      "assets/sounds/cali/MajorThirdAscending(Bb).mp3",
      "assets/sounds/cali/MajorThirdAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorThirdAscending.mp4",
    sounds: [
      "assets/sounds/cali/MinorThirdAscending(C).mp3",
      "assets/sounds/cali/MinorThirdAscending(Csharp).mp3",
      "assets/sounds/cali/MinorThirdAscending(D).mp3",
      "assets/sounds/cali/MinorThirdAscending(Eb).mp3",
      "assets/sounds/cali/MinorThirdAscending(E).mp3",
      "assets/sounds/cali/MinorThirdAscending(F).mp3",
      "assets/sounds/cali/MinorThirdAscending(Fsharp).mp3",
      "assets/sounds/cali/MinorThirdAscending(G).mp3",
      "assets/sounds/cali/MinorThirdAscending(Gsharp).mp3",
      "assets/sounds/cali/MinorThirdAscending(A).mp3",
      "assets/sounds/cali/MinorThirdAscending(Bb).mp3",
      "assets/sounds/cali/MinorThirdAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MajorThirdDescending.mp4",
    sounds: [
      "assets/sounds/cali/MajorThirdDescending(C).mp3",
      "assets/sounds/cali/MajorThirdDescending(Csharp).mp3",
      "assets/sounds/cali/MajorThirdDescending(D).mp3",
      "assets/sounds/cali/MajorThirdDescending(Eb).mp3",
      "assets/sounds/cali/MajorThirdDescending(E).mp3",
      "assets/sounds/cali/MajorThirdDescending(F).mp3",
      "assets/sounds/cali/MajorThirdDescending(Fsharp).mp3",
      "assets/sounds/cali/MajorThirdDescending(G).mp3",
      "assets/sounds/cali/MajorThirdDescending(Gsharp).mp3",
      "assets/sounds/cali/MajorThirdDescending(A).mp3",
      "assets/sounds/cali/MajorThirdDescending(Bb).mp3",
      "assets/sounds/cali/MajorThirdDescending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorThirdDescending.mp4",
    sounds: [
      "assets/sounds/cali/MinorThirdDescending(C).mp3",
      "assets/sounds/cali/MinorThirdDescending(Csharp).mp3",
      "assets/sounds/cali/MinorThirdDescending(D).mp3",
      "assets/sounds/cali/MinorThirdDescending(Eb).mp3",
      "assets/sounds/cali/MinorThirdDescending(E).mp3",
      "assets/sounds/cali/MinorThirdDescending(F).mp3",
      "assets/sounds/cali/MinorThirdDescending(Fsharp).mp3",
      "assets/sounds/cali/MinorThirdDescending(G).mp3",
      "assets/sounds/cali/MinorThirdDescending(Gsharp).mp3",
      "assets/sounds/cali/MinorThirdDescending(A).mp3",
      "assets/sounds/cali/MinorThirdDescending(Bb).mp3",
      "assets/sounds/cali/MinorThirdDescending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MajorTriadAscending.mp4",
    sounds: [
      "assets/sounds/cali/MajorTriadAscending(C).mp3",
      "assets/sounds/cali/MajorTriadAscending(Csharp).mp3",
      "assets/sounds/cali/MajorTriadAscending(D).mp3",
      "assets/sounds/cali/MajorTriadAscending(Eb).mp3",
      "assets/sounds/cali/MajorTriadAscending(E).mp3",
      "assets/sounds/cali/MajorTriadAscending(F).mp3",
      "assets/sounds/cali/MajorTriadAscending(Fsharp).mp3",
      "assets/sounds/cali/MajorTriadAscending(G).mp3",
      "assets/sounds/cali/MajorTriadAscending(Gsharp).mp3",
      "assets/sounds/cali/MajorTriadAscending(A).mp3",
      "assets/sounds/cali/MajorTriadAscending(Bb).mp3",
      "assets/sounds/cali/MajorTriadAscending(B).mp3"
    ]
  },
  {
    ani: "assets/ani/cali/MinorTriadAscending.mp4",
    sounds: [
      "assets/sounds/cali/MinorTriadAscending(C).mp3",
      "assets/sounds/cali/MinorTriadAscending(Csharp).mp3",
      "assets/sounds/cali/MinorTriadAscending(D).mp3",
      "assets/sounds/cali/MinorTriadAscending(Eb).mp3",
      "assets/sounds/cali/MinorTriadAscending(E).mp3",
      "assets/sounds/cali/MinorTriadAscending(F).mp3",
      "assets/sounds/cali/MinorTriadAscending(Fsharp).mp3",
      "assets/sounds/cali/MinorTriadAscending(G).mp3",
      "assets/sounds/cali/MinorTriadAscending(Gsharp).mp3",
      "assets/sounds/cali/MinorTriadAscending(A).mp3",
      "assets/sounds/cali/MinorTriadAscending(Bb).mp3",
      "assets/sounds/cali/MinorTriadAscending(B).mp3"
    ]
  }
];

const melos = [
  {
    ani: "assets/ani/melo/melo1.mp4",
    sounds: [
      "assets/sounds/melo/melo1_1.mp3",
      "assets/sounds/melo/melo1_2.mp3",
      "assets/sounds/melo/melo1_3.mp3"
    ]
  },
  {
    ani: "assets/ani/melo/melo2.mp4",
    sounds: [
      "assets/sounds/melo/melo2_1.mp3",
      "assets/sounds/melo/melo2_2.mp3",
      "assets/sounds/melo/melo2_3.mp3"
    ]
  },
  {
    ani: "assets/ani/melo/melo3.mp4",
    verticalOffset: 9,
    sounds: [
      "assets/sounds/melo/melo3_1.mp3",
      "assets/sounds/melo/melo3_2.mp3",
      "assets/sounds/melo/melo3_3.mp3"
    ]
  },
  {
    ani: "assets/ani/melo/melo4.mp4",
    verticalOffset: 9,
    sounds: [
      "assets/sounds/melo/melo4_1.mp3",
      "assets/sounds/melo/melo4_2.mp3",
      "assets/sounds/melo/melo4_3.mp3"
    ]
  },
  {
    ani: "assets/ani/melo/melo5.mp4",
    verticalOffset: 9,
    sounds: [
      "assets/sounds/melo/melo5_1.mp3",
      "assets/sounds/melo/melo5_2.mp3",
      "assets/sounds/melo/melo5_3.mp3"
    ]
  },
  {
    ani: "assets/ani/melo/melo6.mp4",
    sounds: [
      "assets/sounds/melo/melo6_1.mp3",
      "assets/sounds/melo/melo6_2.mp3",
      "assets/sounds/melo/melo6_3.mp3"
    ]
  },
  // melo7
  {
    ani: "assets/ani/melo/melo7.mp4",
    sounds: [
      "assets/sounds/melo/melo7_1.mp3",
      "assets/sounds/melo/melo7_2.mp3",
      "assets/sounds/melo/melo7_3.mp3"
    ]
  }
];
const sightReadingAnis = [
  "assets/ani/compo/stroke/Bach.mp4",
  "assets/ani/compo/stroke/Mozart.mp4",
  "assets/ani/compo/stroke/Debussy.mp4",
  "assets/ani/compo/stroke/DuaLipa.mp4",
  "assets/ani/compo/stroke/Blondie.mp4",
  "assets/ani/compo/stroke/INXS.mp4",
  "assets/ani/compo/stroke/Eilish.mp4",
  "assets/ani/compo/stroke/DojaCat.mp4",
  "assets/ani/compo/stroke/DaftPunk.mp4",
  "assets/ani/compo/stroke/Aha.mp4",
  "assets/ani/compo/stroke/Beethoven.mp4",
  "assets/ani/compo/stroke/TheKillers.mp4",
  "assets/ani/compo/stroke/DuranDuran.mp4",
"assets/ani/compo/stroke/Satie.mp4",
"assets/ani/compo/stroke/Grieg.mp4",
  "assets/ani/compo/stroke/Duke.mp4",
  "assets/ani/compo/stroke/Schumann.mp4",
];
let availableSightReadingAnis = [...sightReadingAnis];
const singleNoteSounds = [
  "assets/sounds/cali/HighPizzC.mp3",
  "assets/sounds/cali/HighPizzCsharp.mp3",
  "assets/sounds/cali/HighPizzD.mp3",
  "assets/sounds/cali/HighPizzEb.mp3",
  "assets/sounds/cali/HighPizzE.mp3",
  "assets/sounds/cali/HighPizzF.mp3",
  "assets/sounds/cali/HighPizzFsharp.mp3",
  "assets/sounds/cali/HighPizzG.mp3",
  "assets/sounds/cali/HighPizzGsharp.mp3",
  "assets/sounds/cali/HighPizzA.mp3",
  "assets/sounds/cali/HighPizzBb.mp3",
  "assets/sounds/cali/HighPizzB.mp3"
];
// Same note ordering as singleNoteSounds — played on sprout retraction
// (see reverseStarted below), matched to whichever note's HighPizz played.
const lowPizzSounds = [
  "assets/sounds/cali/LowPizzC.mp3",
  "assets/sounds/cali/LowPizzCsharp.mp3",
  "assets/sounds/cali/LowPizzD.mp3",
  "assets/sounds/cali/LowPizzEb.mp3",
  "assets/sounds/cali/LowPizzE.mp3",
  "assets/sounds/cali/LowPizzF.mp3",
  "assets/sounds/cali/LowPizzFsharp.mp3",
  "assets/sounds/cali/LowPizzG.mp3",
  "assets/sounds/cali/LowPizzGsharp.mp3",
  "assets/sounds/cali/LowPizzA.mp3",
  "assets/sounds/cali/LowPizzBb.mp3",
  "assets/sounds/cali/LowPizzB.mp3"
];

// Same note ordering as singleNoteSounds/singleNoteHitAnis above, used
// to translate a rando file's embedded note into a noteIndex.
const noteNames = ["C", "Csharp", "D", "Eb", "E", "F", "Fsharp", "G", "Gsharp", "A", "Bb", "B"];

// One entry per rando file. Add new files here as they show up —
// their note is parsed automatically from the filename below.
const randoNoteFiles = [
  "rando_1_B.mp3",
  "rando_2_B.mp3",
  "rando_3_D.mp3",
  "rando_4_Gsharp.mp3",
  "rando_5_G.mp3",
  "rando_6_G.mp3",
  "rando_7_D.mp3",
  "rando_8_Csharp.mp3",
  "rando_9_D.mp3",
  "rando_10_C.mp3",
  "rando_11_G.mp3",
  "rando_12_E.mp3",
  "rando_13_Gsharp.mp3",
  "rando_14_Fsharp.mp3",
  "rando_15_F.mp3",
  "rando_16_F.mp3",
  "rando_17_G.mp3",
  "rando_18_C.mp3",
  "rando_19_Eb.mp3",
  "rando_20_F.mp3",
  "rando_21_G.mp3",
  "rando_22_F.mp3",
  "rando_23_C.mp3",
  "rando_24_Eb.mp3",
  "rando_25_E.mp3",
  "rando_26_A.mp3",
  "rando_27_C.mp3",
  "rando_28_A.mp3",
  "rando_29_E.mp3",
  "rando_30_Eb.mp3",
  "rando_31_Eb.mp3",
  "rando_32_Fsharp.mp3",
  "rando_33_A.mp3",
  "rando_34_Eb.mp3",
  "rando_35_Fsharp.mp3",
  "rando_36_A.mp3",
  "rando_37_Csharp.mp3",
  "rando_38_Gsharp.mp3",
  "rando_39_G.mp3",
  "rando_40_C.mp3",
  "rando_41_C.mp3",
  "rando_42_D.mp3",
  "rando_43_G.mp3",
  "rando_44_A.mp3",
  "rando_45_C.mp3",
  "rando_46_B.mp3",
  "rando_47_C.mp3",
  "rando_48_D.mp3",
  "rando_49_C.mp3",
  "rando_50_A.mp3",
  "rando_51_Eb.mp3",
  "rando_52_D.mp3",
  "rando_53_A.mp3",
  "rando_54_G.mp3",
  "rando_55_A.mp3",
  "rando_56_D.mp3",
  "rando_57_Bb.mp3",
  "rando_58_Gsharp.mp3",
  "rando_59_A.mp3",
  "rando_60_Eb.mp3",
  "rando_61_E.mp3",
  "rando_62_Csharp.mp3",
  "rando_63_D.mp3",
  "rando_64_A.mp3",
  "rando_65_B.mp3",
  "rando_66_Eb.mp3",
  "rando_67_Csharp.mp3",
  "rando_68_C.mp3",
  "rando_69_Csharp.mp3",
  "rando_70_Csharp.mp3",
  "rando_71_D.mp3",
  "rando_72_C.mp3",
  "rando_73_C.mp3",
  "rando_74_C.mp3",
  "rando_75_B.mp3",
  "rando_76_Eb.mp3",
  "rando_77_F.mp3",
  "rando_78_Csharp.mp3",
  "rando_79_D.mp3",
  "rando_80_Csharp.mp3",
  "rando_81_C.mp3",
  "rando_82_D.mp3",
  "rando_83_Bb.mp3",
  "rando_84_A.mp3",
  "rando_85_C.mp3",
  "rando_86_Eb.mp3",
  "rando_86_G.mp3",
  "rando_87_F.mp3",
  "rando_88_Gsharp.mp3",
  "rando_89_D.mp3",
  "rando_90_B.mp3",
  "rando_91_G.mp3",
  "rando_92_D.mp3",
  "rando_93_Bb.mp3",
  "rando_94_F.mp3",
  "rando_95_C.mp3",
  "rando_96_B.mp3",
  "rando_97_Fsharp.mp3",
  "rando_98_D.mp3",
  "rando_99_A.mp3",
  "rando_100_G.mp3",
  "rando_101_A.mp3",
  "rando_102_G.mp3",
  "rando_103_A.mp3",
  "rando_104_Fsharp.mp3",
  "rando_105_D.mp3",
  "rando_106_D.mp3",
  "rando_107_D.mp3",
  "rando_108_E.mp3",
  "rando_109_F.mp3",
  "rando_110_E.mp3",
  "rando_111_E.mp3",
  "rando_112_Gsharp.mp3",
  "rando_113_G.mp3",
  "rando_114_A.mp3",
  "rando_115_D.mp3",
  "rando_116_Csharp.mp3",
  "rando_117_G.mp3",
  "rando_118_E.mp3",
  "rando_119_D.mp3",
  "rando_120_G.mp3",
  "rando_121_D.mp3",
  "rando_122_C.mp3",
  "rando_123_E.mp3",
  "rando_124_D.mp3",
  "rando_125_G.mp3",
  "rando_126_F.mp3",
  "rando_127_E.mp3",
  "rando_128_D.mp3",
  "rando_129_A.mp3"
];

function parseNoteFromRandoFilename(filename) {
  // Longest names first so e.g. "Csharp" isn't matched as "C".
  const sortedNotes = [...noteNames].sort((a, b) => b.length - a.length);
  for (const note of sortedNotes) {
    if (filename.endsWith(`_${note}.mp3`)) return note;
  }
  return null;
}

const randoSounds = randoNoteFiles
  .map(file => ({ file, note: parseNoteFromRandoFilename(file) }))
  .filter(r => r.note !== null);


const techniqueSounds = [
  "assets/sounds/cali/MajorScaleAscending(C).mp3",
  "assets/sounds/cali/MajorScaleAscending(Csharp).mp3",
  "assets/sounds/cali/MajorScaleAscending(D).mp3",
  "assets/sounds/cali/MajorScaleAscending(Eb).mp3",
  "assets/sounds/cali/MajorScaleAscending(E).mp3",
  "assets/sounds/cali/MajorScaleAscending(F).mp3",
  "assets/sounds/cali/MajorScaleAscending(Fsharp).mp3",
  "assets/sounds/cali/MajorScaleAscending(G).mp3",
  "assets/sounds/cali/MajorScaleAscending(Gsharp).mp3",
  "assets/sounds/cali/MajorScaleAscending(A).mp3",
  "assets/sounds/cali/MajorScaleAscending(Bb).mp3",
  "assets/sounds/cali/MajorScaleAscending(B).mp3",
  "assets/sounds/cali/MinorScaleAscending(C).mp3",
  "assets/sounds/cali/MinorScaleAscending(Csharp).mp3",
  "assets/sounds/cali/MinorScaleAscending(D).mp3",
  "assets/sounds/cali/MinorScaleAscending(Eb).mp3",
  "assets/sounds/cali/MinorScaleAscending(E).mp3",
  "assets/sounds/cali/MinorScaleAscending(F).mp3",
  "assets/sounds/cali/MinorScaleAscending(Fsharp).mp3",
  "assets/sounds/cali/MinorScaleAscending(G).mp3",
  "assets/sounds/cali/MinorScaleAscending(Gsharp).mp3",
  "assets/sounds/cali/MinorScaleAscending(A).mp3",
  "assets/sounds/cali/MinorScaleAscending(Bb).mp3",
  "assets/sounds/cali/MinorScaleAscending(B).mp3",
  "assets/sounds/cali/MajorOctaveAscending(C).mp3",
  "assets/sounds/cali/MajorOctaveAscending(Csharp).mp3",
  "assets/sounds/cali/MajorOctaveAscending(D).mp3",
  "assets/sounds/cali/MajorOctaveAscending(Eb).mp3",
  "assets/sounds/cali/MajorOctaveAscending(E).mp3",
  "assets/sounds/cali/MajorOctaveAscending(F).mp3",
  "assets/sounds/cali/MajorOctaveAscending(Fsharp).mp3",
  "assets/sounds/cali/MajorOctaveAscending(G).mp3",
  "assets/sounds/cali/MajorOctaveAscending(Gsharp).mp3",
  "assets/sounds/cali/MajorOctaveAscending(A).mp3",
  "assets/sounds/cali/MajorOctaveAscending(Bb).mp3",
  "assets/sounds/cali/MajorOctaveAscending(B).mp3",
  "assets/sounds/cali/MinorOctaveAscending(C).mp3",
  "assets/sounds/cali/MinorOctaveAscending(Csharp).mp3",
  "assets/sounds/cali/MinorOctaveAscending(D).mp3",
  "assets/sounds/cali/MinorOctaveAscending(Eb).mp3",
  "assets/sounds/cali/MinorOctaveAscending(E).mp3",
  "assets/sounds/cali/MinorOctaveAscending(F).mp3",
  "assets/sounds/cali/MinorOctaveAscending(Fsharp).mp3",
  "assets/sounds/cali/MinorOctaveAscending(G).mp3",
  "assets/sounds/cali/MinorOctaveAscending(Gsharp).mp3",
  "assets/sounds/cali/MinorOctaveAscending(A).mp3",
  "assets/sounds/cali/MinorOctaveAscending(Bb).mp3",
  "assets/sounds/cali/MinorOctaveAscending(B).mp3",
  "assets/sounds/cali/MajorScaleDescending(C).mp3",
  "assets/sounds/cali/MajorScaleDescending(Csharp).mp3",
  "assets/sounds/cali/MajorScaleDescending(D).mp3",
  "assets/sounds/cali/MajorScaleDescending(Eb).mp3",
  "assets/sounds/cali/MajorScaleDescending(E).mp3",
  "assets/sounds/cali/MajorScaleDescending(F).mp3",
  "assets/sounds/cali/MajorScaleDescending(Fsharp).mp3",
  "assets/sounds/cali/MajorScaleDescending(G).mp3",
  "assets/sounds/cali/MajorScaleDescending(Gsharp).mp3",
  "assets/sounds/cali/MajorScaleDescending(A).mp3",
  "assets/sounds/cali/MajorScaleDescending(Bb).mp3",
  "assets/sounds/cali/MajorScaleDescending(B).mp3",
  "assets/sounds/cali/MinorScaleDescending(C).mp3",
  "assets/sounds/cali/MinorScaleDescending(Csharp).mp3",
  "assets/sounds/cali/MinorScaleDescending(D).mp3",
  "assets/sounds/cali/MinorScaleDescending(Eb).mp3",
  "assets/sounds/cali/MinorScaleDescending(E).mp3",
  "assets/sounds/cali/MinorScaleDescending(F).mp3",
  "assets/sounds/cali/MinorScaleDescending(Fsharp).mp3",
  "assets/sounds/cali/MinorScaleDescending(G).mp3",
  "assets/sounds/cali/MinorScaleDescending(Gsharp).mp3",
  "assets/sounds/cali/MinorScaleDescending(A).mp3",
  "assets/sounds/cali/MinorScaleDescending(Bb).mp3",
  "assets/sounds/cali/MinorScaleDescending(B).mp3"
];

const plopSounds = [
  "assets/sounds/plop/Plop.mp3",
  "assets/sounds/plop/Plop1.mp3",
  "assets/sounds/plop/Plop2.mp3",
  "assets/sounds/plop/Plop3.mp3",
  "assets/sounds/plop/Plop4.mp3",
  "assets/sounds/plop/Plop5.mp3",
  "assets/sounds/plop/Plop6.mp3",
  "assets/sounds/plop/Plop7.mp3"
];

const sightReadingSounds = [
  "assets/sounds/sightread/clacker1.mp3",
  "assets/sounds/sightread/clacker2.mp3",
  "assets/sounds/sightread/clacker3.mp3"
];

const droneSounds = [
  "assets/sounds/drone/Drone_1_C.mp3",
  "assets/sounds/drone/Drone_1_Csharp.mp3",
  "assets/sounds/drone/Drone_1_D.mp3",
  "assets/sounds/drone/Drone_1_Eb.mp3",
  "assets/sounds/drone/Drone_1_E.mp3",
  "assets/sounds/drone/Drone_1_F.mp3",
  "assets/sounds/drone/Drone_1_Fsharp.mp3",
  "assets/sounds/drone/Drone_1_G.mp3",
  "assets/sounds/drone/Drone_1_Gsharp.mp3",
  "assets/sounds/drone/Drone_1_A.mp3",
  "assets/sounds/drone/Drone_1_Bb.mp3",
  "assets/sounds/drone/Drone_1_B.mp3"
].map(src => { const a = new Audio(src); a.preload = "none"; return a; });

const grooveSounds = [
  "assets/sounds/groove/Groove_1_120bpm.mp3",
  "assets/sounds/groove/Groove_2_120bpm.mp3",
  "assets/sounds/groove/Groove_3_120bpm.mp3",
  "assets/sounds/groove/Groove_4_120bpm.mp3",
  "assets/sounds/groove/Groove_5_120bpm.mp3",
  "assets/sounds/groove/Groove_6_120bpm.mp3",
  "assets/sounds/groove/Groove_7_120bpm.mp3"
].map(src => { const a = new Audio(src); a.preload = "none"; return a; });

let grooveAudioContext = null;

let grooveActive = false;
let grooveBpm = null;
let grooveBobBlend = 0;
let grooveBobPhase = 0;
let grooveBobAmount = 0;

const diamondTextSvgs = [
  "assets/ani/diamondtext/DiamondTest1.svg",
  "assets/ani/diamondtext/DiamondTest2.svg",
  "assets/ani/diamondtext/DiamondTest3.svg",
  "assets/ani/diamondtext/DiamondTest4.svg",
  "assets/ani/diamondtext/DiamondTest5.svg"
];

const svg = document.getElementById("svg");
const white = document.getElementById("stringWhite");
const gold  = document.getElementById("stringGold");

const POINTS = 160;
let width, height, centerY;

let y = new Float32Array(POINTS);
let v = new Float32Array(POINTS);

const playhead = document.getElementById("movingDiamond");
const playheadSize = 12.8;
playhead.style.opacity = "0";
playhead.style.transition = "opacity 0.5s ease";
playhead.setAttributeNS(null, "visibility", "hidden");
let playheadRevealed = false;

let pointerProgress = 0;
let pointerSpeed = 1 / 60000;
let pointerPaused = false;
const diamondData = [];

let isDraggingPoint = false;
let draggedIndex = null;

const minIndex = Math.floor(POINTS * 0.1);
const maxIndex = Math.floor(POINTS * 0.9);

const spacing = 5;
let availableIndices = [];
for (let i = minIndex; i <= maxIndex; i++) {
  availableIndices.push(i);
}
for (let i = availableIndices.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [availableIndices[i], availableIndices[j]] = [availableIndices[j], availableIndices[i]];
}

const numMelodies = Math.floor(Math.random() * 4) + 2;
const numSightReading = Math.floor(Math.random() * 2) + 2;
const numTechniques = Math.floor(Math.random() * 4) + 2;
const numSingles = Math.floor(Math.random() * 5) + 6;
let indicesPool = availableIndices.slice();

function pickIndexAndRemove(pool, usedIndices, spacing) {
  for (let i = 0; i < pool.length; i++) {
    const idx = pool[i];
    if (!usedIndices.some(u => Math.abs(u - idx) < spacing)) {
      pool.splice(i, 1);
      return idx;
    }
  }
  return null;
}

let usedIndices = [];
const sightReadingSpacing = spacing * 3;
for (let i = 0; i < numMelodies; i++) {
  const idx = pickIndexAndRemove(indicesPool, usedIndices, spacing);
  if (idx == null) break;
  usedIndices.push(idx);
  diamondData.push({ index: idx, category: "melody", scale: 0.4 });
}
for (let i = 0; i < numSightReading; i++) {
  const idx = pickIndexAndRemove(indicesPool, usedIndices, sightReadingSpacing);
  if (idx == null) break;
  usedIndices.push(idx);
  diamondData.push({ index: idx, category: "sight", scale: 0.4 });
}
for (let i = 0; i < numTechniques; i++) {
  const idx = pickIndexAndRemove(indicesPool, usedIndices, spacing);
  if (idx == null) break;
  usedIndices.push(idx);
  diamondData.push({
    index: idx,
    category: "technique",
    scale: 0.4,
    jumpOffset: 0,
    jumpVelocity: 0
  });
}
// Spawn exactly two Melo objects per generation
for (let i = 0; i < 2; i++) {
  const idx = pickIndexAndRemove(indicesPool, usedIndices, spacing);
  if (idx != null) {
    usedIndices.push(idx);
    diamondData.push({
      index: idx,
      category: "melo",
      scale: 0.4,
      jumpOffset: 0,
      jumpVelocity: 0
    });
  }
}
// Reduce the number of small diamonds (singles) by one
for (let i = 0; i < numSingles - 1; i++) {
  const idx = pickIndexAndRemove(indicesPool, usedIndices, spacing);
  if (idx == null) break;
  usedIndices.push(idx);
  diamondData.push({ index: idx, category: "single", scale: 0.2 });
}
diamondData.sort((a, b) => a.index - b.index);

const mediumDiamondLabelPool = [
  "assets/ani/diamondtext/BossaNova.mp4",
  "assets/ani/diamondtext/Tango.mp4",
  "assets/ani/diamondtext/AlbertiBass.mp4",
  "assets/ani/diamondtext/Ostinato.mp4",
  "assets/ani/diamondtext/WalkingBass.mp4",
  "assets/ani/diamondtext/Fugue.mp4",
  "assets/ani/diamondtext/Bebop.mp4",
  "assets/ani/diamondtext/Waltz.mp4",
  "assets/ani/diamondtext/Funk.mp4",
  "assets/ani/diamondtext/Impressionism.mp4",
  "assets/ani/diamondtext/Blues.mp4"
];
let availableMediumDiamondLabels = [...mediumDiamondLabelPool];

const aniElements = [];
for (let i = 0; i < diamondData.length; i++) {
  const obj = diamondData[i];
  const vid = document.createElement("video");
  if (obj.category === "single") {
    vid.src = singleNoteAni;
  } else if (obj.category === "technique" || obj.category === "melo") {
    obj.technique = obj.category === "melo"
      ? melos[Math.floor(Math.random() * melos.length)]
      : techniques[Math.floor(Math.random()*techniques.length)];
    vid.src = obj.technique.ani;
  } else {
    vid.src = singleNoteAni;
  }
  vid.muted = true;
  vid.playsInline = true;
  // Not loaded until revealObjects() calls .play() on it (staggered,
  // well after Cadenza has already started) — see warmSecondaryMedia.
  vid.preload = "none";
  vid.style.position = "absolute";
  vid.style.pointerEvents = "none";
  vid.style.transform = `translate(-50%, -50%) scale(${obj.scale})`;
  vid.style.zIndex = 2;
  vid.style.opacity = "0";
  vid.style.transition = "opacity 0.5s ease";
  if (obj.category === "single") {
    vid.style.overflow = "hidden";
    vid.style.clipPath = "inset(25% 25% 25% 25%)";
  } else if (obj.category === "sight" || obj.category === "melody") {
    vid.style.clipPath = "inset(30% 30% 30% 30%)";
  }
  document.body.appendChild(vid);
  vid.playbackRate = 0.5;
 
  diamondData[i].video = vid;
  if (obj.category === "single") {
    const hitVid = document.createElement("video");
    hitVid.src = singleNoteHitAnis[0];
    hitVid.muted = true;
    hitVid.playsInline = true;
    hitVid.style.position = "absolute";
    hitVid.style.pointerEvents = "none";
    hitVid.style.zIndex = 2;
    hitVid.style.opacity = "0";
    hitVid.style.transition = "opacity 0.2s ease";
    hitVid.playbackRate = 0.5;
    // Not loaded eagerly — its .src gets swapped and .load() called
    // explicitly at pluck time (see the singleDiamond pluck logic),
    // and the actual note videos are separately warmed in
    // warmSecondaryMedia() via singleNoteHitAniPreloads.
    hitVid.preload = "none";
    hitVid.style.transform = "translate(-50%, -50%) scale(0.16)";
    hitVid.addEventListener("ended", () => {
      hitVid.pause();
      hitVid.currentTime = hitVid.duration;
      hitVid.style.opacity = "0";
      hitVid.retractSprout = true;
    });
    document.body.appendChild(hitVid);
    diamondData[i].hitVideo = hitVid;
  }
  if (obj.category === "sight") {
    const stroke = document.createElement("video");
    if (availableSightReadingAnis.length === 0) {
      availableSightReadingAnis = [...sightReadingAnis];
    }
    const sightChoice = availableSightReadingAnis.splice(
      Math.floor(Math.random() * availableSightReadingAnis.length),
      1
    )[0];
    stroke.src = sightChoice;
    stroke.muted = true;
    stroke.playsInline = true;
    stroke.preload = "none";
    stroke.playbackRate = 0.5;
    stroke.style.position = "absolute";
    stroke.style.pointerEvents = "none";
    stroke.style.zIndex = 1;
    stroke.style.opacity = "0";
    stroke.style.transform = "translate(-50%, -50%) scale(0.25)";
    document.body.appendChild(stroke);
    diamondData[i].strokeVideo = stroke;

    const bodyVideo = document.createElement("video");
    const composer = sightChoice.split("/").pop().replace(".mp4", "");
    const bodyOptions = {
      Bach: ["Bach_JesuBleibet.mp4", "Bach_InventioNo1.mp4"],
      Mozart: ["Mozart_EinMädchen.mp4", "Mozart_AllaTurca.mp4"],
      Debussy: ["Debussy_ArabesqueNo1.mp4", "Debussy_DoctorGradus.mp4", "Debussy_ClairDeLune.mp4"],
      DuaLipa: ["DuaLipa_Don'tStartNow.mp4"],
      Blondie: ["Blondie_HeartOfGlass.mp4", "Blondie_CallMe.mp4"],
      INXS: ["INXS_NeedYouTonight.mp4"],
      Eilish: ["Eilish_WhatWasIMadeFor.mp4", "Eilish_BadGuy.mp4", "Eilish_BirdsOfAFeather.mp4"],
      DojaCat: ["DojaCat_KissMeMore.mp4", "DojaCat_PaintTheTownRed.mp4"],
      DaftPunk: ["DaftPunk_OneMoreTime.mp4", "DaftPunk_AroundTheWorld.mp4"],
      Aha: ["Aha_TakeOnMe.mp4"],
      Beethoven: ["Beethoven_ForElise.mp4", "Beethoven_Pastorale.mp4"],
      TheKillers: ["TheKillers_MrBrightside.mp4", "TheKillers_Human.mp4"],
      DuranDuran: ["DuranDuran_OrdinaryWorld.mp4"],
      Satie: ["Satie_GnossienneNo1.mp4", "Satie_GymnopedieNo1.mp4"],
      Grieg: ["Grieg_MorningMood.mp4", "Grieg_Mountainking.mp4"],
      Duke: ["Duke_SentimentalMood.mp4", "Duke_ItDontMean.mp4"],
      Schumann: ["Schumann_Dreamery.mp4", "Schumann_VonFremden.mp4", "Schumann_Mondnacht.mp4"],
    };
    const bodySoundOptions = {
      Bach: ["Bach_JesuBleibet", "Bach_InventioNo1"],
      Mozart: ["Mozart_EinMädchen", "Mozart_AllaTurca"],
      Debussy: ["Debussy_ArabesqueNo1", "Debussy_DoctorGradus", "Debussy_ClairDeLune"],
      DuaLipa: ["DuaLipa_Don'tStartNow"],
      Blondie: ["Blondie_HeartOfGlass", "Blondie_CallMe"],
      INXS: ["INXS_NeedYouTonight"],
      Eilish: ["Eilish_WhatWasIMadeFor", "Eilish_BadGuy", "Eilish_BirdsOfAFeather"],
      DojaCat: ["DojaCat_KissMeMore", "DojaCat_PaintTheTownRed"],
      DaftPunk: ["DaftPunk_OneMoreTime", "DaftPunk_AroundTheWorld"],
      Aha: ["Aha_TakeOnMe"],
      Beethoven: ["Beethoven_ForElise", "Beethoven_Pastorale"],
      TheKillers: ["TheKillers_MrBrightside", "TheKillers_Human"],
      DuranDuran: ["DuranDuran_OrdinaryWorld"],
      Satie: ["Satie_GnossienneNo1", "Satie_GymnopedieNo1"],
      Grieg: ["Grieg_MorningMood", "Grieg_Mountainking"],
      Duke: ["Duke_SentimentalMood", "Duke_ItDontMean"],
      Schumann: ["Schumann_Dreamery", "Schumann_VonFremden", "Schumann_Mondnacht"],
    };
    const possibleBodies = bodyOptions[composer] || [];
    bodyVideo.src = possibleBodies.length
      ? `assets/ani/compo/body/${possibleBodies[Math.floor(Math.random() * possibleBodies.length)]}`
      : "";
    bodyVideo.muted = true;
    bodyVideo.playsInline = true;
    bodyVideo.preload = "none";
    bodyVideo.playbackRate = 0.5;
    bodyVideo.style.position = "absolute";
    bodyVideo.style.pointerEvents = "none";
    bodyVideo.style.zIndex = "1";
    bodyVideo.style.opacity = "0";
    bodyVideo.style.transform = "translate(-50%, -50%) scale(0.25)";
    document.body.appendChild(bodyVideo);
    diamondData[i].bodyVideo = bodyVideo;
    // Add bodyTitle and bodySounds
    const bodyTitle = bodyVideo.src.split("/").pop().replace(".mp4", "");
    const bodySoundFiles = Array.from({ length: 3 }, (_, index) => {
      return `assets/sounds/compo/${bodyTitle}_${index + 1}.mp3`;
    });
    diamondData[i].bodySounds = bodySoundFiles;
  }
  aniElements.push(vid);
}

// Create (but don't yet load) the little-diamond hit animations exactly
// once (previously this ran once PER single diamond — with e.g. 7
// singles that meant 7 x 12 = 84 redundant <video> elements). Actual
// loading is deferred to warmSecondaryMedia(), see below.
const singleNoteHitAniPreloads = singleNoteHitAnis.map(src => {
  const preload = document.createElement("video");
  preload.src = src;
  preload.preload = "none";
  preload.muted = true;
  return preload;
});

// Object "apparition" (diamonds/technique/sight-reading videos fading
// in and starting playback) is deferred until the string itself
// starts being revealed — see revealObjects(), called from revealString().
function revealObjects() {
  for (let i = 0; i < diamondData.length; i++) {
    const vid = diamondData[i].video;
    setTimeout(() => {
      vid.style.opacity = "1";
      vid.currentTime = 0;
      vid.play();

      if (diamondData[i].strokeVideo) {
        diamondData[i].strokeVideo.style.opacity = "1";
        diamondData[i].strokeVideo.currentTime = 0;
        diamondData[i].strokeVideo.play();
      }
    }, 1000 + i * 200);
  }
}
const singleNoteAudio = singleNoteSounds.map(src => {
  const audio = new Audio(src);
  audio.preload = "none";
  return audio;
});
const lowPizzAudio = lowPizzSounds.map(src => {
  const audio = new Audio(src);
  audio.preload = "none";
  return audio;
});
// NOTE: techniqueAudio and sightReadingAudio pools were removed here —
// techniqueSounds/sightReadingSounds were being fully preloaded (75
// files combined) into pools that nothing in this file ever reads.
// Pure wasted network/CPU cost on every page load.
const plopAudio = plopSounds.map(src => {
  const audio = new Audio(src);
  audio.preload = "none";
  return audio;
});

const thudAudio = Array.from({ length: 24 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/thud/Thud_${n}.mp3`);
  a.preload = "none";
  return a;
});

const littleThudAudio = Array.from({ length: 5 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/thud/LittleThud_${n}.mp3`);
  a.preload = "none";
  return a;
});

const castaAudio = Array.from({ length: 3 }, (_, i) => {
  const a = new Audio(`assets/sounds/rando/Casta_${i + 1}.mp3`);
  a.preload = "none";
  return a;
});

function playCastaSound() {
  const audio = castaAudio[Math.floor(Math.random() * castaAudio.length)].cloneNode();
  audio.play().catch(() => {});
}

const sproutUpAudio = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/sprout/Sprout_Up_${n}.mp3`);
  a.preload = "none";
  return a;
});

const sproutThudAudio = Array.from({ length: 6 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/audio/thud/SproutThud_${n}.mp3`);
  a.preload = "none";
  return a;
});

const rushAudio = Array.from({ length: 5 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/rush/Rush_${n}.mp3`);
  a.preload = "none";
  return a;
});

const waveAudio = Array.from({ length: 9 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/wave/wave_${n}.mp3`);
  a.preload = "none";
  return a;
});

const endAudio = Array.from({ length: 7 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  const a = new Audio(`assets/sounds/end/end_${n}.mp3`);
  a.preload = "none";
  return a;
});

// All of the pools above (~150+ media elements combined, across the
// diamond-object videos created earlier in this file too) used to be
// fetched eagerly, in one synchronous burst, the moment the script
// parsed — well before the user ever clicked to start, and racing
// Cadenza.mp4/CadenzaStroke.mp4 (the very first thing the user actually
// sees) for bandwidth and CPU. On a fast machine with a warm cache that
// burst resolves invisibly; on a slower connection or weaker device it
// can starve Cadenza and the string-reveal videos, producing exactly
// the "laggy, stalls halfway, only a couple objects appear" symptom.
// Every pool is now built with preload="none" instead, and only
// actually told to load here, once, right after Cadenza's own playback
// has already started — see beginExperience().
const deferredMediaElements = [
  ...droneSounds,
  ...grooveSounds,
  ...singleNoteAudio,
  ...lowPizzAudio,
  ...plopAudio,
  ...thudAudio,
  ...littleThudAudio,
  ...castaAudio,
  ...sproutUpAudio,
  ...sproutThudAudio,
  ...rushAudio,
  ...waveAudio,
  ...endAudio,
  ...singleNoteHitAniPreloads,
  ...aniElements,
  ...diamondData.map(d => d.hitVideo).filter(Boolean),
  ...diamondData.map(d => d.strokeVideo).filter(Boolean),
  ...diamondData.map(d => d.bodyVideo).filter(Boolean),
];
function warmSecondaryMedia() {
  for (const el of deferredMediaElements) {
    el.preload = "auto";
    el.load();
  }
}

function playSproutUpSound() {
  const audio = sproutUpAudio[Math.floor(Math.random() * sproutUpAudio.length)].cloneNode();
  audio.volume = 0.5;
  audio.play().catch(() => {});
}

function playSproutThudSound() {
  const audio = sproutThudAudio[Math.floor(Math.random() * sproutThudAudio.length)].cloneNode();
  audio.play().catch(() => {});
}

function playRushSound() {
  const audio = rushAudio[Math.floor(Math.random() * rushAudio.length)].cloneNode();
  audio.volume = 0.25;
  audio.play().catch(() => {});
}

function playWaveSound() {
  const audio = waveAudio[Math.floor(Math.random() * waveAudio.length)].cloneNode();
  audio.volume = 0.7;
  audio.play().catch(() => {});
}

function playEndSound() {
  const audio = endAudio[Math.floor(Math.random() * endAudio.length)].cloneNode();
  audio.play().catch(() => {});
}

function fadeOutDiamondVisuals(d) {
  [d.video, d.hitVideo, d.strokeVideo, d.bodyVideo].forEach(el => {
    if (!el) return;
    el.style.transition = "opacity 1.25s ease";
    el.style.opacity = "0";
  });
}
diamondData.forEach(d => {
  d.triggered = false;
  d.plopPlayed = false;
  d.littleThudPlayed = false;
  d.rippleFaded = false;
});
const activeSprouts = [];
let lastSingleNoteIndex = -1;
let activeDroneNoteIndex = null;
let droneActive = false;
const singleNoteSproutLengths = [45, 51, 58, 64, 70, 77, 83, 89, 96, 102, 109, 115];

function getNextSingleNoteIndex() {
  if (activeDroneNoteIndex !== null) {
    lastSingleNoteIndex = activeDroneNoteIndex;
    return activeDroneNoteIndex;
  }
  let noteIndex;
  do {
    noteIndex = Math.floor(Math.random() * singleNoteAudio.length);
  } while (singleNoteAudio.length > 1 && noteIndex === lastSingleNoteIndex);
  lastSingleNoteIndex = noteIndex;
  return noteIndex;
}

const TENSION = 0.18;
const DAMPING = 0.985;

const WAVE_AMPLITUDE = 0.22;
const WAVE_SPEED = 0.015;
const WAVE_LENGTH = 18;
let currentWaveAmplitude = WAVE_AMPLITUDE;
let currentWaveSpeed = WAVE_SPEED;
let droneSpringBlend = 0;
let wavePhase = Math.random() * Math.PI * 2;
let introWaveBoost = (0.8 + Math.random() * 0.4) * 7.0;
const introWaveLength = WAVE_LENGTH * (0.9 + Math.random() * 0.2);
const introWaveSpeed = WAVE_SPEED * (0.95 + Math.random() * 0.1);

function slopeAngleAtFractionalIndex(fi) {
  const i = Math.floor(fi);
  const i0 = Math.max(0, i - 1);
  const i1 = Math.min(POINTS - 1, i + 1);

  const dy = y[i1] - y[i0];
  const dx = (i1 - i0) * (width / (POINTS - 1));

  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const MAX_TILT = 18;
  return Math.max(-MAX_TILT, Math.min(MAX_TILT, angle));
}

function resize() {
  width = svg.clientWidth;
  height = svg.clientHeight * 1.2;
  centerY = height / 2;
}
window.addEventListener("resize", resize);
resize();

const stringRevealRect = document.getElementById("stringRevealRect");
stringRevealRect.setAttribute("height", svg.clientHeight * 1.2);

// Cached once instead of re-querying by ID every single animation frame.
const goldGlowFilterPrimitive = document.getElementById("goldGlow").firstElementChild;
const goldStop0El = document.getElementById("goldStop0");
const goldStop1El = document.getElementById("goldStop1");
const goldStop2El = document.getElementById("goldStop2");
let glowFrameCounter = 0;

let stringRevealAnim = null;
let stringRevealStarted = false;

function revealString() {
  revealObjects();
  stringRevealStarted = true;
  playWaveSound();
  stringRevealAnim = stringRevealRect.animate([
    { width: 0 },
    { width: "100%" }
  ], {
    duration: 2000,
    easing: "ease-out",
    fill: "forwards"
  });

  // Once the string has actually reached the right side, wait 1s,
  // then fade the playhead in and immediately "rush" it to the next
  // object, exactly as if the spacebar had just been pressed.
  stringRevealAnim.finished.then(() => {
    setTimeout(() => {
      playhead.style.opacity = "1";
      playheadRevealed = true;
      playRushSound();
      dashToNextAnchor();
    }, 1000);
  });
}

// Play Cadenza.mp4 centered on screen first, starting 0.5s after
// page load. The big string's apparition (reveal animation) is
// triggered exactly 2.5s after Cadenza starts playing.
// (cadenzaVideo itself was already created at the very top of this
// file so its fetch could be dispatched first — see the note there.)
cadenzaVideo.playsInline = true;
// Muted so this is never subject to autoplay-with-sound blocking on its
// own — the click/spacebar gate below governs when playback starts.
cadenzaVideo.muted = true;
cadenzaVideo.style.position = "fixed";
cadenzaVideo.style.top = "50%";
cadenzaVideo.style.left = "50%";
cadenzaVideo.style.transform = "translate(-50%, -50%)";
cadenzaVideo.style.zIndex = "0";

// CadenzaStroke.mp4 sits directly underneath Cadenza.mp4 — same
// position, same size, played in unison — but is never masked, so
// it stays fully visible everywhere while Cadenza.mp4 is dimmed/cut
// away underneath the string.
cadenzaStrokeVideo.playsInline = true;
cadenzaStrokeVideo.muted = true;
cadenzaStrokeVideo.style.position = "fixed";
cadenzaStrokeVideo.style.top = "50%";
cadenzaStrokeVideo.style.left = "50%";
cadenzaStrokeVideo.style.transform = "translate(-50%, -50%)";
cadenzaStrokeVideo.style.zIndex = "0";
document.body.appendChild(cadenzaStrokeVideo);

// Keep CadenzaStroke.mp4 tightly synced to Cadenza.mp4's playback
// position, correcting any drift beyond a small threshold.
cadenzaVideo.addEventListener("timeupdate", () => {
  const drift = Math.abs(cadenzaVideo.currentTime - cadenzaStrokeVideo.currentTime);
  if (drift > 0.08) {
    cadenzaStrokeVideo.currentTime = cadenzaVideo.currentTime;
  }
});

// Mask so Cadenza.mp4 is only visible underneath the big string,
// and the mask boundary is redrawn every frame in draw() to track
// the string's motion exactly (see cadenzaClipPoly updates below).
// CadenzaStroke.mp4 is intentionally left untouched by this mask.
const cadenzaClipSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
cadenzaClipSvg.setAttribute("width", "0");
cadenzaClipSvg.setAttribute("height", "0");
cadenzaClipSvg.style.position = "absolute";
const cadenzaClipPath = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
cadenzaClipPath.setAttribute("id", "cadenzaUnderStringClip");
cadenzaClipPath.setAttribute("clipPathUnits", "userSpaceOnUse");
const cadenzaClipPoly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
cadenzaClipPath.appendChild(cadenzaClipPoly);
cadenzaClipSvg.appendChild(cadenzaClipPath);
document.body.appendChild(cadenzaClipSvg);
cadenzaVideo.style.clipPath = "url(#cadenzaUnderStringClip)";
document.body.appendChild(cadenzaVideo);

// --- Click-or-spacebar start gate --------------------------------------
// Nothing plays automatically on page load. A plain black screen is shown
// until the user clicks it or presses spacebar; either one counts as the
// "user gesture" browsers require before audio/video is allowed to play,
// and it also means step() (the main animation loop) doesn't start
// running until the user is actually ready.
const startOverlay = document.createElement("div");
startOverlay.style.position = "fixed";
startOverlay.style.inset = "0";
startOverlay.style.background = "#000";
startOverlay.style.zIndex = "9999";
startOverlay.style.cursor = "pointer";
document.body.appendChild(startOverlay);

let experienceStarted = false;
function beginExperience() {
  if (experienceStarted) return;
  experienceStarted = true;
  startOverlay.removeEventListener("click", beginExperience);
  window.removeEventListener("keydown", handleStartKeydown);
  startOverlay.remove();

  cadenzaVideo.play().catch(() => {});
  cadenzaStrokeVideo.currentTime = 0;
  cadenzaStrokeVideo.play().catch(() => {});

  // Cadenza's own fetch was already dispatched first (see the top of
  // this file) and is now underway. Only now — after the click gesture,
  // and after Cadenza has the network to itself for a beat — do we ask
  // the browser to start loading everything else.
  warmSecondaryMedia();

  setTimeout(() => {
    revealString();
  }, 2500);

  step();
}
function handleStartKeydown(e) {
  if (e.key === " ") {
    e.preventDefault();
    beginExperience();
  }
}
startOverlay.addEventListener("click", beginExperience);
window.addEventListener("keydown", handleStartKeydown);

cadenzaVideo.addEventListener("ended", () => {
  cadenzaVideo.remove();
}, { once: true });

cadenzaStrokeVideo.addEventListener("ended", () => {
  cadenzaStrokeVideo.remove();
}, { once: true });

function pluck(x, strength = 30) {
  const i = Math.floor((x / width) * (POINTS - 1));
  v[i] -= strength;
}

function getNearestPointIndex(clientX) {
  const svgRect = svg.getBoundingClientRect();
  const x = clientX - svgRect.left;
  const t = x / width;
  return Math.max(0, Math.min(POINTS - 1, Math.round(t * (POINTS - 1))));
}

function step() {
  const droneTarget = droneActive ? 1 : 0;
  droneSpringBlend += (droneTarget - droneSpringBlend) * 0.02;
  const introBlend = Math.min(introWaveBoost / 7.0, 1);
  currentWaveSpeed = (WAVE_SPEED * (1 - introBlend) + introWaveSpeed * introBlend) * (1 - droneSpringBlend * 0.5);
  if (introWaveBoost > 1) introWaveBoost *= 0.992;
  currentWaveAmplitude = WAVE_AMPLITUDE * introWaveBoost * (1 - droneSpringBlend * 0.5);
  wavePhase += currentWaveSpeed;

  // Groove bobbing state update
  const grooveTarget = grooveActive ? 1 : 0;
  grooveBobBlend += (grooveTarget - grooveBobBlend) * 0.02;

  if (grooveBpm) {
    const bobFrequency = (grooveBpm * 1) / 60;
    grooveBobPhase += (Math.PI * 2 * bobFrequency) / 60;
    grooveBobAmount = Math.sin(grooveBobPhase) * 2;
  } else {
    grooveBobAmount *= 0.95;
  }

  // Right-to-left "settling" ripple, triggered once when the end of
  // the string is reached. It sweeps the entire wave once (5s, right
  // to left) as a traveling bump. Behind it, the wave keeps moving —
  // just with a gentler rocking than the default, resting amplitude.
  let rippleFrontIndex = null;
  if (endRippleActive) {
    const elapsed = performance.now() - endRippleStartTime;
    const progressFrac = Math.min(elapsed / END_RIPPLE_DURATION, 1);
    rippleFrontIndex = (POINTS - 1) * (1 - progressFrac);
    if (progressFrac >= 1) {
      endRippleActive = false;
      waveFullySettled = true;
    }

    diamondData.forEach(d => {
      if (!d.rippleFaded && d.index >= rippleFrontIndex) {
        d.rippleFaded = true;
        fadeOutDiamondVisuals(d);
      }
    });
  }
  const RIPPLE_BUMP_WIDTH = 2;
  const RIPPLE_BUMP_STRENGTH = 0.2;
  const SETTLED_AMPLITUDE_FACTOR = 0.2; // gentler rocking than the default state

  for (let i = 1; i < POINTS - 1; i++) {
    if (isDraggingPoint && i === draggedIndex) continue;
    const laplace =
      y[i - 1] +
      y[i + 1] -
      2 * y[i];

    v[i] += laplace * TENSION;

    let isSettled = waveFullySettled;
    if (!isSettled && rippleFrontIndex !== null) {
      isSettled = i > rippleFrontIndex + RIPPLE_BUMP_WIDTH;
    }

    const ambientScale = isSettled ? SETTLED_AMPLITUDE_FACTOR : 1;
    const currentWaveLength = WAVE_LENGTH * (1 - introBlend) + introWaveLength * introBlend;
    const phase = wavePhase - i / currentWaveLength;
    v[i] += Math.sin(phase) * currentWaveAmplitude * 0.04 * ambientScale;

    if (grooveBobBlend > 0.001) {
      v[i] += grooveBobAmount * grooveBobBlend * 0.08 * ambientScale;
    }

    if (isSettled) {
      // Gently ease back toward center so the string doesn't drift or
      // slope off to one side — without killing the slow rocking.
      v[i] += -y[i] * 0.006;
    }

    if (rippleFrontIndex !== null) {
      const dist = i - rippleFrontIndex;
      if (Math.abs(dist) <= RIPPLE_BUMP_WIDTH * 2) {
        const gaussian = Math.exp(-(dist * dist) / (2 * RIPPLE_BUMP_WIDTH * RIPPLE_BUMP_WIDTH));
        v[i] += gaussian * RIPPLE_BUMP_STRENGTH;
      }
    }

    v[i] *= DAMPING;
  }

  for (let i = 0; i < POINTS; i++) {
    y[i] += v[i];
  }

  // Wrapped so that if draw() ever throws for any reason, the animation
  // loop still reschedules itself instead of dying silently and
  // permanently (which is what happened with the reverse-playback bug
  // above) — the error is logged instead of taking down the whole piece.
  try {
    draw();
  } catch (err) {
    console.error("draw() error (frame skipped, loop continues):", err);
  }
  requestAnimationFrame(step);
}

function draw() {
  // Read layout geometry ONCE, before any writes happen this frame.
  // Previously this wrote SVG points first, THEN called
  // getBoundingClientRect() twice more further down — each read after a
  // write forces the browser to synchronously recompute layout
  // ("layout thrashing"), 60 times a second, getting pricier as more
  // video/sprout elements exist. This was a real, escalating cost.
  const svgRect = svg.getBoundingClientRect();
  const videoRect = cadenzaVideo.getBoundingClientRect();

  let pts = "";
  for (let i = 0; i < POINTS; i++) {
    const x = (i / (POINTS - 1)) * width;
    pts += `${x},${centerY + y[i]} `;
  }
  white.setAttribute("points", pts);
  gold.setAttribute("points", pts);

  {
    const svgRectForClip = svgRect;
    const topY = -1000;
    const bottomY = videoRect.height + 1000;

    const curvePts = [];
    for (let i = 0; i < POINTS; i++) {
      const x = (i / (POINTS - 1)) * width;
      const pageX = svgRectForClip.left + x;
      const pageY = svgRectForClip.top + centerY + y[i];
      curvePts.push([pageX - videoRect.left, pageY - videoRect.top]);
    }

    const firstLocalX = curvePts[0][0];
    const lastLocalX = curvePts[curvePts.length - 1][0];

    // Read the ACTUAL current progress of the string reveal animation,
    // so the mask slides in in perfect lockstep with it. Before the
    // reveal has started, progress stays 0 and the mask has no effect.
    let progress = 0;
    if (stringRevealStarted && stringRevealAnim) {
      const timing = stringRevealAnim.effect.getComputedTiming();
      progress = (typeof timing.progress === "number") ? timing.progress : 1;
    }
    progress = Math.max(0, Math.min(1, progress));

    const revealIdx = Math.max(0, Math.min(POINTS - 1, Math.round(progress * (POINTS - 1))));
    const revealLocalX = curvePts[revealIdx][0];

    // Everywhere left of the reveal point: only the area ABOVE the
    // curve is visible (i.e. the mask covers what's underneath the
    // string). Everywhere right of it (not yet revealed): unmasked.
    let clipPts = `${firstLocalX},${topY} ${lastLocalX},${topY} ${lastLocalX},${bottomY} ${revealLocalX},${bottomY} `;
    for (let i = revealIdx; i >= 0; i--) {
      clipPts += `${curvePts[i][0]},${curvePts[i][1]} `;
    }
    cadenzaClipPoly.setAttribute("points", clipPts.trim());
  }

  if (!pointerPaused) {
    pointerProgress += pointerSpeed;
    pointerProgress = Math.min(pointerProgress, 1);
  }

  if (!endReached && pointerProgress >= 1) {
    endReached = true;
    playEndSound();
    endRippleActive = true;
    endRippleStartTime = performance.now();
  }

  setProgress(pointerProgress);

  const pulse = 0.75 + 0.25 * Math.sin(performance.now() * 0.0012);
  // Animating feGaussianBlur's stdDeviation forces a full re-rasterize of
  // the filter region — expensive. Updating at ~20fps instead of 60fps
  // is visually identical for this slow pulse but cuts the cost by 2/3.
  glowFrameCounter++;
  if (glowFrameCounter % 3 === 0) {
    goldGlowFilterPrimitive.setAttribute("stdDeviation", (5 + pulse * 2).toFixed(2));
  }

  const trailPx = 400;
  const endPct = pointerProgress * 100;
  const startPct = Math.max(0, ((pointerProgress * width - trailPx) / width) * 100);

  goldStop0El.setAttribute("offset", startPct + "%");
  goldStop1El.setAttribute("offset", (startPct + (endPct - startPct) * 0.8) + "%");
  goldStop2El.setAttribute("offset", endPct + "%");

  let t = pointerProgress;

  aniElements.forEach((vid, i) => {
    const obj = diamondData[i];
    const idx = obj.index;
    const xPos = (idx / (POINTS - 1)) * width;
    let yPos = centerY + y[idx];

    if (obj.category === "technique" || obj.category === "melo") {
      obj.jumpVelocity += 0.45;
      obj.jumpOffset += obj.jumpVelocity;

      if (obj.jumpOffset > 0) {
        obj.jumpOffset = 0;
        obj.jumpVelocity *= -0.35;
      }

      yPos += obj.jumpOffset;
      if (obj.category === "melo") {
        if (obj.technique.ani.includes("melo1") || obj.technique.ani.includes("melo2")) {
          yPos -= 13;
        } else {
          yPos -= obj.technique.verticalOffset ?? 13;
        }
      }
    }

    const angle = slopeAngleAtFractionalIndex(idx);
    vid.style.left = svgRect.left + xPos + "px";
    vid.style.top  = svgRect.top + yPos + "px";
    vid.style.transform =
      `translate(-50%, -50%) rotate(${angle}deg) scale(${obj.scale})`;
    if (obj.strokeVideo) {
      obj.strokeVideo.style.left = svgRect.left + xPos + "px";
      obj.strokeVideo.style.top = svgRect.top + yPos - 60 + "px";
    }
    if (obj.bodyVideo) {
      obj.bodyVideo.style.left = svgRect.left + xPos + "px";
      obj.bodyVideo.style.top = svgRect.top + yPos - 60 + "px";
    }
  });

  diamondData.forEach(d => {
    if (!d.hitVideo) return;

    const idx = d.index;
    const xPos = (idx / (POINTS - 1)) * width;
    const yPos = centerY + y[idx];

    d.hitVideo.style.left = svgRect.left + xPos + "px";
    d.hitVideo.style.top = svgRect.top + yPos - 15 + "px";
    d.hitVideo.style.transform =
      `translate(-50%, -50%) scale(0.16)`;
  });

  diamondData.forEach(d => {
    if (d.category !== "single") return;

    const hit = Math.abs(t * (POINTS - 1) - d.index) < 0.5;

    if (hit && !d.triggered) {
      let castaPlayed = false;
      if (!d.littleThudPlayed) {
        d.littleThudPlayed = true;
        const littleThud = littleThudAudio[Math.floor(Math.random() * littleThudAudio.length)].cloneNode();
        littleThud.play().catch(() => {});

        if (Math.random() < 0.5) {
          castaPlayed = true;
          playCastaSound();
        }
      }

      const center = d.index;
      const rippleStrength = 1.6;
      const rippleRadius = 7;
      for (let j = -rippleRadius; j <= rippleRadius; j++) {
        const idx = center + j;
        if (idx < 0 || idx >= POINTS) continue;
        const falloff = 1 - Math.abs(j) / (rippleRadius + 1);
        v[idx] += rippleStrength * falloff;
      }

      const alreadySprouting = activeSprouts.some(
        s => s.singleDiamond === d && !s.permanent
      );
      if (!alreadySprouting) {
        setTimeout(() => {
          const noteIndex = getNextSingleNoteIndex();
          const sprout = document.createElementNS("http://www.w3.org/2000/svg", "line");
          sprout.setAttribute("stroke", "white");
          sprout.setAttribute("stroke-width", "1");
          sprout.setAttribute("stroke-linecap", "round");
          svg.appendChild(sprout);

          const composerProximity = 6;
          const growsDown = diamondData.some(other =>
            other !== d &&
            other.category === "sight" &&
            Math.abs(other.index - d.index) <= composerProximity
          );

          activeSprouts.push({
            line: sprout,
            index: d.index,
            start: performance.now(),
            duration: 700,
            length: singleNoteSproutLengths[noteIndex],
            noteIndex,
            permanent: false,
            growsDown,
            labelShown: false,
            label: null,
            singleDiamond: d,
            plucked: false,
            castaPlayed,
            randoStarted: false,
            randoFinished: false
          });
          playSproutUpSound();
        }, 1000);
      }
      d.triggered = true;
      markFirstHit();
    }

    if (!hit) {
      d.triggered = false;
    }
  });

  diamondData.forEach(d => {
    if (d.category !== "melody" && d.category !== "technique" && d.category !== "melo") return;

    const hit = Math.abs(t * (POINTS - 1) - d.index) < 0.5;

    if (hit && !d.triggered) {
      if (d.category === "melody") {
        // Play thud sound (once per trigger)
        const thud = thudAudio[Math.floor(Math.random() * thudAudio.length)].cloneNode();
        thud.play().catch(() => {});
      }

      if (d.category === "melody" && !d.sproutCreated) {
        setTimeout(() => {
          const sprout = document.createElementNS("http://www.w3.org/2000/svg", "line");
          sprout.setAttribute("stroke", "white");
          sprout.setAttribute("stroke-width", "1");
          sprout.setAttribute("stroke-linecap", "round");
          svg.appendChild(sprout);

          const composerProximity = 6;
          const growsDown = diamondData.some(other =>
            other !== d &&
            other.category === "melody" &&
            Math.abs(other.index - d.index) <= composerProximity
          );

          activeSprouts.push({
            line: sprout,
            index: d.index,
            start: performance.now(),
            duration: 1800,
            length: 60 + Math.random() * 228,
            permanent: true,
            growsDown,
            labelShown: false,
            label: null,
            mediumDiamond: d,
            parentDiamond: d,
          });
          playSproutUpSound();
          d.sproutCreated = true;
        }, 1000);
      }
      if (d.category === "melo") {
        const plop = plopAudio[Math.floor(Math.random()*plopAudio.length)].cloneNode();
        plop.play().catch(()=>{});

        setTimeout(() => {
          const audio = new Audio(d.technique.sounds[Math.floor(Math.random()*d.technique.sounds.length)]);
          audio.play().catch(()=>{});
        }, 800);

        d.jumpVelocity = -8 / 2;
      } else if (d.category === "technique") {
        const index = activeDroneNoteIndex !== null
          ? activeDroneNoteIndex
          : Math.floor(Math.random() * d.technique.sounds.length);
        setTimeout(() => {
          const audio = new Audio(d.technique.sounds[index]);
          audio.volume = 0.3;
          audio.play().catch(() => {});
        }, 800);

        if (!d.plopPlayed) {
          const plop = plopAudio[Math.floor(Math.random() * plopAudio.length)].cloneNode();
          plop.play().catch(() => {});
          d.plopPlayed = true;
        }

        d.jumpVelocity = -8 / 2;
      }
      const center = d.index;
      const rippleStrength = 1.6;
      const rippleRadius = 7;
      for (let j = -rippleRadius; j <= rippleRadius; j++) {
        const idx = center + j;
        if (idx < 0 || idx >= POINTS) continue;
        const falloff = 1 - Math.abs(j) / (rippleRadius + 1);
        v[idx] += rippleStrength * falloff;
      }
      d.triggered = true;
      markFirstHit();
    }

    if (!hit) {
      d.triggered = false;
      if (d.category === "technique") {
        d.plopPlayed = false;
      }
    }
  });

  diamondData.forEach(d => {
    if (d.category !== "sight") return;

    const hit = Math.abs(t * (POINTS - 1) - d.index) < 0.5;

    if (hit && !d.triggered) {
      // Play thud sound (once per trigger)
      const thud = thudAudio[Math.floor(Math.random() * thudAudio.length)].cloneNode();
      thud.play().catch(() => {});

      const center = d.index;
      const rippleStrength = 1.6;
      const rippleRadius = 7;
      for (let j = -rippleRadius; j <= rippleRadius; j++) {
        const idx = center + j;
        if (idx < 0 || idx >= POINTS) continue;
        const falloff = 1 - Math.abs(j) / (rippleRadius + 1);
        v[idx] += rippleStrength * falloff;
      }
   
      if (!d.sproutCreated) {
        d.sproutCreated = true;
      }
      if (d.bodyVideo) {
        d.bodyVideo.style.opacity = "1";
        d.bodyVideo.currentTime = 0;
        d.bodyVideo.play();

        if (d.bodySounds) {
          setTimeout(() => {
            const sound = new Audio(d.bodySounds[Math.floor(Math.random() * d.bodySounds.length)]);
            sound.addEventListener("loadedmetadata", () => {
              const sproutDelay = Math.max(0, (sound.duration - 2) * 1000);
              setTimeout(() => {
                const sprout = document.createElementNS("http://www.w3.org/2000/svg", "line");
                sprout.setAttribute("stroke", "white");
                sprout.setAttribute("stroke-width", "1");
                sprout.setAttribute("stroke-linecap", "round");
                svg.appendChild(sprout);

                activeSprouts.push({
                  line: sprout,
                  index: d.index,
                  start: performance.now(),
                  duration: 1800,
                  length: 30 + Math.random() * 114,
                  permanent: true,
                  growsDown: true,
                  labelShown: false,
                  label: null,
                  mediumDiamond: false,
                  parentDiamond: d,
                });
                playSproutUpSound();
              }, sproutDelay);
            }, { once: true });
            sound.play().catch(() => {});
          }, 1000);
        }
      }
      d.triggered = true;
      markFirstHit();
    }

    if (!hit) {
      d.triggered = false;
    }
  });

  const now = performance.now();
  for (let i = activeSprouts.length - 1; i >= 0; i--) {
    const s = activeSprouts[i];
    const t = Math.min((now - s.start) / s.duration, 1);
    const ease = 1 - Math.pow(1 - t, 5);

    const x = (s.index / (POINTS - 1)) * width;
    const yBase = centerY + y[s.index];

    const angle = slopeAngleAtFractionalIndex(s.index) * Math.PI / 180;
    if (s.singleDiamond && !s.retracting && !s.retracted) {
      if (s.singleDiamond.hitVideo && s.singleDiamond.hitVideo.retractSprout) {
        s.retracting = true;
        s.retractStart = now;
        s.singleDiamond.hitVideo.retractSprout = false;
      }
      if (s.autoRetractTime && now >= s.autoRetractTime) {
        s.retracting = true;
        s.retractStart = now;
      }
    }
    if (s.parentDiamond && !s.retracting && !s.retracted && s.parentDiamond.rippleFaded) {
      s.retracting = true;
      s.retractStart = now;
      s.silentRetract = true;
      if (s.label) {
        s.label.style.transition = "opacity 1.25s ease";
        s.label.style.opacity = "0";
      }
    }
    let currentLength = s.length * ease;
    if (s.retracting) {
      const retractT = Math.min((now - s.retractStart) / 700, 1);
      const easeOut = 1 - Math.pow(retractT, 3);
      currentLength *= easeOut;
      if (retractT >= 1) {
        currentLength = 0;
        s.retracted = true;

          if (!s.returnRippleDone) {
            s.returnRippleDone = true;
            if (!s.silentRetract) {
              const center = s.index;
              const rippleStrength = 1.6;
              const rippleRadius = 7;
              for (let j = -rippleRadius; j <= rippleRadius; j++) {
                const idx = center + j;
                if (idx < 0 || idx >= POINTS) continue;
                const falloff = 1 - Math.abs(j) / (rippleRadius + 1);
                v[idx] += (s.growsDown ? -rippleStrength : rippleStrength) * falloff;
              }
              playSproutThudSound();
            }
          }
      }
    }

    const bendLength = currentLength * 0.42;
    const upperLength = currentLength - bendLength;

    const bendDx = Math.sin(angle) * bendLength;
    const bendDy = Math.cos(angle) * bendLength;

    const xMid = x + bendDx;
    const yMid = yBase - bendDy;
    const yTop = yMid - upperLength;
    const direction = s.growsDown ? -1 : 1;

    if (!s.path) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.classList.add("sprout-polyline");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "white");
      path.setAttribute("stroke-width", "2");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
      s.path = path;
      s.line.setAttribute("stroke", "none");
    }

    const straightStart = currentLength * 0.66;
    const bendAmount = bendDx;

    const control1X = x + bendAmount * 0.65;
    const control1Y = yBase - direction * bendDy * 0.45;
    const control2X = x + bendAmount;
    const control2Y = yBase - direction * straightStart;
    let tipX = x;

    // Lazy snake sway while waiting on the rando sound. It keeps going
    // at full strength right up until the pluck (HighPizz) fires — no
    // anticipatory straightening. Once plucked, it lazily unwinds back
    // to the middle from wherever it was.
    let snakeC1 = 0;
    let snakeC2 = 0;
    let snakeTip = 0;
    if (s.singleDiamond && s.randoStarted && !s.plucked) {
      const elapsed = (now - s.randoStartTime) / 1000;
      const lazySpeed = 2.0;
      const waveFreq = 2.4;
      const amp = 5.75;
      snakeC1 = Math.sin(elapsed * lazySpeed + 0.33 * waveFreq) * amp;
      snakeC2 = Math.sin(elapsed * lazySpeed + 0.66 * waveFreq) * amp;
      snakeTip = Math.sin(elapsed * lazySpeed + 1.0 * waveFreq) * amp;
    } else if (s.singleDiamond && s.snakeReleaseStart) {
      const dt = (now - s.snakeReleaseStart) / 1000;
      const releaseDuration = 1.4; // lazy, gentle return
      const p = Math.min(1, dt / releaseDuration);
      const remaining = Math.pow(1 - p, 2); // gentle, lazy taper back to 0
      snakeC1 = s.snakeFreezeC1 * remaining;
      snakeC2 = s.snakeFreezeC2 * remaining;
      snakeTip = s.snakeFreezeTip * remaining;
    }

    if (s.pluckStart) {
      const dt = (now - s.pluckStart) / 1000;
      const wobble = Math.exp(-dt * 6) * Math.sin(dt * 40) * 10;
      tipX += wobble;
    }
    const tipY = yBase - direction * currentLength;

    if (!s.reverseStarted) {
      s.path.setAttribute(
        "d",
        `M ${x},${yBase} C ${control1X + snakeC1},${control1Y} ${control2X + snakeC2},${control2Y} ${tipX + snakeTip},${tipY}`
      );
    }

    if (s.singleDiamond) {
      if (!s.plucked && t >= 1) {
        if (s.castaPlayed && !s.randoStarted) {
          s.randoStarted = true;
          s.randoStartTime = now;
          const randoChoice = randoSounds[Math.floor(Math.random() * randoSounds.length)];
          const randoNoteIndex = noteNames.indexOf(randoChoice.note);
          s.noteIndex = randoNoteIndex; // HighPizz + littlediamond must match this note
          const randoAudioEl = new Audio(`assets/sounds/rando/${randoChoice.file}`);
          const EARLY_TRIGGER_SECONDS = 2;
          randoAudioEl.addEventListener("timeupdate", () => {
            if (!isFinite(randoAudioEl.duration)) return;
            const remaining = randoAudioEl.duration - EARLY_TRIGGER_SECONDS - randoAudioEl.currentTime;
            s.randoRemaining = remaining;
            if (!s.randoFinished && remaining <= 0) {
              s.randoFinished = true;
            }
          });
          randoAudioEl.addEventListener("ended", () => {
            s.randoFinished = true;
          }, { once: true });
          randoAudioEl.play().catch(() => {
            s.randoFinished = true;
          });
        }

        if (!s.castaPlayed || s.randoFinished) {
          s.snakeFreezeC1 = snakeC1;
          s.snakeFreezeC2 = snakeC2;
          s.snakeFreezeTip = snakeTip;
          s.snakeReleaseStart = now;

          s.plucked = true;
          const noteIndex = s.noteIndex;
          // Set video src to match audio index
          const d = s.singleDiamond;
          if (d.hitVideo) {
            d.hitVideo.pause();
            d.hitVideo.src = singleNoteHitAnis[noteIndex];
            d.hitVideo.load();
            d.hitVideo.currentTime = 0;
            d.hitVideo.retractSprout = false;
          }
          const audio = singleNoteAudio[noteIndex].cloneNode();
          audio.play().catch(() => {});
          s.pluckStart = performance.now();
          if (d.hitVideo) {
            d.hitVideo.style.opacity = "1";
            d.hitVideo.currentTime = 0;
            d.hitVideo.style.left = (svgRect.left + tipX) + "px";
            d.hitVideo.style.top = (svgRect.top + tipY - (s.growsDown ? -25 : 25)) + "px";
            d.hitVideo.play();
          }
          s.autoRetractTime = now + 4600;
        }
      }
      if (s.singleDiamond && s.singleDiamond.hitVideo && s.plucked && s.singleDiamond.hitVideo.style.opacity !== "0") {
        const d = s.singleDiamond;
        d.hitVideo.style.left = (svgRect.left + tipX) + "px";
        d.hitVideo.style.top = (svgRect.top + tipY - (s.growsDown ? -25 : 25)) + "px";
      }
    }

    if (s.permanent) {
      if (t >= (1 - 1000 / s.duration) && !s.labelShown) {
        const labelVideo = document.createElement("video");
        const DRONE_MP4 = "assets/ani/diamondtext/Drone.mp4";
        const DRONE_END_MP4 = "assets/ani/diamondtext/DroneEnd.mp4";
        const GROOVE_MP4 = "assets/ani/diamondtext/Groove.mp4";
        const GROOVE_END_MP4 = "assets/ani/diamondtext/GrooveEnd.mp4";
        let forceGroove = false;
        if (s.mediumDiamond && !grooveActive) {
          forceGroove = false;
        }
        let labelSrc = null;
        if (forceGroove) {
          labelSrc = GROOVE_MP4;
        } else {
          if (s.mediumDiamond) {
            if (availableMediumDiamondLabels.length === 0) {
              availableMediumDiamondLabels = [...mediumDiamondLabelPool];
            }
            let labelChoices = availableMediumDiamondLabels.slice();
            if (!droneActive) {
              // Allow DRONE_MP4 and GROOVE_MP4 as extra choices (never duplicated)
              labelChoices = labelChoices.concat([DRONE_MP4, GROOVE_MP4]);
            }
            const idx = Math.floor(Math.random() * labelChoices.length);
            const chosenLabel = labelChoices[idx];
            if (chosenLabel === DRONE_MP4 || chosenLabel === GROOVE_MP4) {
              labelSrc = chosenLabel;
            } else {
              const removeIdx = availableMediumDiamondLabels.indexOf(chosenLabel);
              if (removeIdx !== -1) {
                availableMediumDiamondLabels.splice(removeIdx, 1);
              }
              labelSrc = chosenLabel;
            }
          } else {
            const labelVideos = [
              "assets/ani/diamondtext/BossaNova.mp4",
              "assets/ani/diamondtext/Tango.mp4",
              "assets/ani/diamondtext/AlbertiBass.mp4",
              "assets/ani/diamondtext/Ostinato.mp4",
              "assets/ani/diamondtext/WalkingBass.mp4",
              "assets/ani/diamondtext/Fugue.mp4",
              "assets/ani/diamondtext/Bebop.mp4",
              "assets/ani/diamondtext/Waltz.mp4",
              "assets/ani/diamondtext/Funk.mp4"
            ];
            labelSrc = labelVideos[Math.floor(Math.random() * labelVideos.length)];
          }
        }
        labelVideo.src = labelSrc;
        labelVideo.muted = true;
        labelVideo.playsInline = true;
        labelVideo.preload = "auto";
        labelVideo.style.position = "absolute";
        labelVideo.style.pointerEvents = "none";
        labelVideo.style.zIndex = "5";
        labelVideo.style.opacity = "0";
        labelVideo.style.transition = "opacity 1.5s ease";
        labelVideo.style.clipPath = "inset(10% 10% 10% 10%)";
        labelVideo.style.transform = "translate(-50%, -50%) scale(0.075)";
        let droneAudio = null;
        let droneAudioEnded = false;
        let droneEndVideoStarted = false;
        let grooveAudios = [];
        let grooveAudioEnded = false;
        let grooveEndVideoStarted = false;
        let grooveEndingSoon = false;

        labelVideo.addEventListener("ended", () => {
          // Default: pause and freeze on last frame. Drone/Groove labels
          // install their OWN "ended" listener below to loop instead —
          // both used to fire on every loop iteration and fight each
          // other for as long as the drone/groove played. Skip here for
          // those two cases.
          if (labelSrc === DRONE_MP4 || labelSrc === GROOVE_MP4) return;
          labelVideo.pause();
          labelVideo.currentTime = labelVideo.duration;
        });
        document.body.appendChild(labelVideo);
        s.label = labelVideo;
        s.labelShown = true;
        requestAnimationFrame(() => {
          labelVideo.style.opacity = "1";
          labelVideo.currentTime = 0;
          labelVideo.play();

          if (labelVideo.src.endsWith("Groove.mp4")) {
            // Do not allow overlapping Grooves
            if (grooveActive) {
              labelVideo.pause();
              return;
            }
            grooveActive = true;
            grooveBpm = 120;
            // Randomly choose three DISTINCT Groove audio files from 120bpm group
            function getThreeDistinctIndices(n) {
              let indices = [];
              while (indices.length < 3) {
                const idx = Math.floor(Math.random() * n);
                if (!indices.includes(idx)) indices.push(idx);
              }
              return indices;
            }

            const grooveIndices = getThreeDistinctIndices(grooveSounds.length);

            grooveAudios = grooveIndices.map(idx => grooveSounds[idx].cloneNode());
            grooveAudios.forEach(audio => {
              audio.volume = 0.35;
              audio.preload = "auto";
            });

            if (!grooveAudioContext) {
              grooveAudioContext = new (window.AudioContext || window.webkitAudioContext)();
            }

            const grooveContext = grooveAudioContext;
            const startTime = grooveContext.currentTime + 0.1;

            Promise.all(grooveAudios.map(audio => {
              return new Promise(resolve => {
                if (audio.readyState >= 2) {
                  resolve();
                } else {
                  audio.addEventListener("canplay", resolve, { once: true });
                  audio.load();
                }
              });
            })).then(() => {
              if (grooveContext.state === "suspended") {
                grooveContext.resume();
              }

              grooveAudios.forEach(audio => {
                audio.currentTime = 0;
                const source = grooveContext.createMediaElementSource(audio);
                const gain = grooveContext.createGain();
                gain.gain.value = 1;
                source.connect(gain);
                gain.connect(grooveContext.destination);
                audio._grooveSource = source;
                audio._grooveStartTime = startTime;
              });

              grooveAudios.forEach(audio => {
                const delay = Math.max(0, (startTime - grooveContext.currentTime) * 1000);
                setTimeout(() => {
                  audio.play().catch(() => {});
                }, delay);
              });
            }).catch(() => {});
            grooveAudioEnded = false;
            grooveEndVideoStarted = false;
            grooveEndingSoon = false;

            // Custom looping and transition logic for Groove.mp4
            function handleGrooveVideoEnded() {
              // While groove audio is playing, keep looping Groove.mp4
              if (!grooveAudioEnded) {
                labelVideo.currentTime = 0;
                labelVideo.play();
              } else if (!grooveEndVideoStarted) {
                // 2. When grooveAudios are ending, switch to GrooveEnd.mp4
                grooveEndVideoStarted = true;
                labelVideo.src = GROOVE_END_MP4;
                labelVideo.load();
                labelVideo.currentTime = 0;
                labelVideo.play();
              }
            }
            function handleGrooveEndVideoEnded() {
              // 5. When GrooveEnd.mp4 ends, pause and freeze on last frame
              labelVideo.pause();
              labelVideo.currentTime = labelVideo.duration;
              grooveActive = false;
              grooveBpm = null;
              grooveBobBlend = 0;
            }
            // Attach event listeners
            labelVideo.addEventListener("ended", function grooveVideoEndedHandler() {
              // Switch behavior depending on which video is playing
              if (labelVideo.src.endsWith("Groove.mp4")) {
                handleGrooveVideoEnded();
              } else if (labelVideo.src.endsWith("GrooveEnd.mp4")) {
                handleGrooveEndVideoEnded();
              }
            });

            // Wait for all grooveAudios to have metadata before scheduling ending
            let loadedCount = 0;
            let durations = [];
            grooveAudios.forEach((audio, idx) => {
              if (audio.readyState >= 1 && !isNaN(audio.duration) && audio.duration > 0) {
                durations[idx] = audio.duration;
                loadedCount++;
              } else {
                audio.addEventListener("loadedmetadata", () => {
                  durations[idx] = audio.duration;
                  loadedCount++;
                  if (loadedCount === grooveAudios.length) maybeScheduleGrooveEnding();
                }, { once: true });
              }
            });
            function maybeScheduleGrooveEnding() {
              if (loadedCount < grooveAudios.length) return;
              // Use the maximum duration (the longest of the three)
              const maxDuration = Math.max(...durations);
              // 3 seconds before playback ends, mark as ending
              setTimeout(() => {
                grooveAudioEnded = true;
              }, Math.max(0, (maxDuration - 3) * 1000));
            }
            if (grooveAudios.every(a => a.readyState >= 1 && !isNaN(a.duration) && a.duration > 0)) {
              durations = grooveAudios.map(a => a.duration);
              loadedCount = grooveAudios.length;
              maybeScheduleGrooveEnding();
            }
            // When all groove audios end, clean up grooveActive
            let endedCount = 0;
            grooveAudios.forEach(audio => {
              audio.addEventListener("ended", () => {
                endedCount++;
                if (endedCount === grooveAudios.length) {
                  // All ended, but don't set grooveActive=false until GrooveEnd.mp4 finishes
                }
              });
            });
          }
          //

          if (labelVideo.src.endsWith("Drone.mp4")) {
            // Pick a drone sound and clone it
            const droneIdx = Math.floor(Math.random() * droneSounds.length);
            activeDroneNoteIndex = droneIdx;
            droneAudio = droneSounds[droneIdx].cloneNode();
            droneAudio.volume = 0.33;
            droneAudioEnded = false;
            droneEndVideoStarted = false;
            droneActive = true;

            // Custom looping and transition logic for Drone.mp4
            function handleDroneVideoEnded() {
              // 1. While droneAudio is playing, loop Drone.mp4
              if (!droneAudioEnded) {
                labelVideo.currentTime = 0;
                labelVideo.play();
              } else if (!droneEndVideoStarted) {
                // 2. When droneAudio is ending, switch to DroneEnd.mp4
                droneEndVideoStarted = true;
                labelVideo.src = DRONE_END_MP4;
                labelVideo.load();
                labelVideo.currentTime = 0;
                labelVideo.play();
              }
            }
            function handleDroneEndVideoEnded() {
              // 5. When DroneEnd.mp4 ends, pause and freeze on last frame
              labelVideo.pause();
              labelVideo.currentTime = labelVideo.duration;
              droneActive = false;
            }
            // Attach event listeners
            labelVideo.addEventListener("ended", function videoEndedHandler() {
              // Switch behavior depending on which video is playing
              if (labelVideo.src.endsWith("Drone.mp4")) {
                handleDroneVideoEnded();
              } else if (labelVideo.src.endsWith("DroneEnd.mp4")) {
                handleDroneEndVideoEnded();
              }
            });

            // After droneAudio.play(), wait for metadata if needed, then schedule transition
            function scheduleDroneTransition() {
              // Wait for metadata if duration is not available yet
              if (isNaN(droneAudio.duration) || droneAudio.duration === 0) {
                droneAudio.addEventListener("loadedmetadata", () => {
                  scheduleDroneTransition();
                }, { once: true });
                return;
              }
              const ms = Math.max(0, (droneAudio.duration - 5) * 1000);
              setTimeout(() => {
                droneAudioEnded = true;
              }, ms);
            }
            // Start audio and schedule transition
            droneAudio.play().catch(() => {});
            scheduleDroneTransition();

            // When drone audio ends, only clear activeDroneNoteIndex
            droneAudio.addEventListener("ended", () => {
              activeDroneNoteIndex = null;
              // Do not set droneAudioEnded or droneActive here
              // If Drone.mp4 has already ended and is not playing, allow natural transition on next video end
            });
          }
        });
      }

      if (s.label) {
        const tipY = yBase - direction * currentLength;
        s.label.style.left = (svgRect.left + x) + "px";
        s.label.style.top = (svgRect.top + tipY - direction * 40) + "px";
        s.label.style.transform = "translate(-50%, -50%) scale(0.4)";
      }
    }

    if (!s.permanent && s.singleDiamond && s.retracted && !s.reverseStarted) {
      s.reverseStarted = true;

      if (s.path) s.path.setAttribute("d", "");
      if (s.line) s.line.style.display = "none";

      // Sprout is retracting/rippling back into the string — play the
      // LowPizz matching whichever note's HighPizz played on the way out.
      if (typeof s.noteIndex === "number" && lowPizzAudio[s.noteIndex]) {
        const lowPizz = lowPizzAudio[s.noteIndex].cloneNode();
        lowPizz.play().catch(() => {});
      }

      const diamond = s.singleDiamond.video;
      if (diamond) {
        // NOTE: negative video.playbackRate ("play in reverse") is not
        // reliably supported by any browser — <video> reverse playback
        // was never actually shipped to spec. In Chrome this either does
        // nothing (video just sits still, "ended" never fires) or throws.
        // Since this ran inside draw(), called from step() BEFORE
        // requestAnimationFrame(step) reschedules the next frame, a throw
        // here killed the entire animation loop permanently — the exact
        // freeze-on-retract behavior being fixed here. Instead, we scrub
        // currentTime backwards ourselves, frame by frame.
        diamond.pause();
        const dur = diamond.duration || 0;
        diamond.currentTime = dur;
        diamond.style.opacity = "1";
        s.reverseVideo = diamond;
        s.reverseDuration = dur;
        s.reverseStartTime = now;
        s.reverseRate = 0.5; // seconds of video-time per second, matching the old |playbackRate|
        if (dur <= 0) {
          diamond.style.opacity = "0";
          s.reverseFinished = true;
        }
      } else {
        s.reverseFinished = true;
      }
    }

    if (s.reverseVideo && !s.reverseFinished) {
      const elapsed = (now - s.reverseStartTime) / 1000;
      const t = Math.max(0, s.reverseDuration - elapsed * s.reverseRate);
      s.reverseVideo.currentTime = t;
      if (t <= 0) {
        s.reverseVideo.style.opacity = "0";
        s.reverseFinished = true;
      }
    }

    if (!s.permanent && (!s.singleDiamond || s.reverseFinished)) {
      if (s.label) s.label.remove();
      if (s.path) s.path.remove();
      s.line.remove();
      activeSprouts.splice(i, 1);
    }
  }

  const fractionalIdx = t * (POINTS - 1);
  const lowIdx = Math.floor(fractionalIdx);
  const highIdx = Math.min(lowIdx + 1, POINTS - 1);
  const alpha = fractionalIdx - lowIdx;
  const movingY = centerY + y[lowIdx] * (1 - alpha) + y[highIdx] * alpha;
  const movingX = t * width;
  const slopeAngle = slopeAngleAtFractionalIndex(fractionalIdx);
  playhead.setAttributeNS(null, "width", playheadSize);
  playhead.setAttributeNS(null, "height", playheadSize);
  playhead.setAttributeNS(
    null,
    "transform",
    `translate(${movingX},${movingY}) rotate(${45 + slopeAngle}) translate(${-playheadSize/2},${-playheadSize/2})`
  );
  if (playheadRevealed) {
    playhead.setAttributeNS(null, "visibility", "visible");
  }
}

function setProgress(fraction) {
  fraction = Math.max(0, Math.min(1, fraction));
  const right = (1 - fraction) * 100;
  gold.style.clipPath = `inset(0 ${right}% 0 0)`;
}

let dashAnimationFrame = null;

// Spacebar stays disabled until the very first object has been hit
// (whether that happens via the automatic post-reveal rush or,
// once enabled, a real spacebar press).
let firstHitOccurred = false;
let spacebarEnabled = false;
let endReached = false;
let endRippleActive = false;
let endRippleStartTime = null;
let waveFullySettled = false;
const END_RIPPLE_DURATION = 5000;

function markFirstHit() {
  if (firstHitOccurred) return;
  firstHitOccurred = true;
  spacebarEnabled = true;
}

function dashToNextAnchor() {
  pointerPaused = false;
  const currentIdx = pointerProgress * (POINTS - 1);
  const anchors = diamondData
    .map(d => d.index)
    .filter(idx => idx > currentIdx)
    .sort((a, b) => a - b);

  // Once there are no more objects ahead, the very end of the string
  // (the far right) becomes the next "touchable" target itself.
  const targetProgress = anchors.length > 0
    ? anchors[0] / (POINTS - 1)
    : 1;

  if (pointerProgress < targetProgress) {
    const duration = 480;
    const start = performance.now();
    const startProgress = pointerProgress;

    function dashStep(now) {
      const elapsed = now - start;
      let t = Math.min(elapsed / duration, 1);

      t = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

      pointerProgress = startProgress + (targetProgress - startProgress) * t;

      if (t < 1) {
        dashAnimationFrame = requestAnimationFrame(dashStep);
      } else {
        pointerSpeed = 1 / 60000;
      }
    }
    dashAnimationFrame = requestAnimationFrame(dashStep);
  } else {
    pointerSpeed *= 1.5;
  }
}

window.addEventListener("keydown", (e) => {
  if (e.key === " " && !spacebarEnabled) return;
  pointerPaused = false;
  switch (e.key) {
    case " ": {
      dashToNextAnchor();
      break;
    }
  }
});

svg.addEventListener("mousedown", (e) => {
  isDraggingPoint = true;
  draggedIndex = getNearestPointIndex(e.clientX);
});

window.addEventListener("mousemove", (e) => {
  if (!isDraggingPoint || draggedIndex === null) return;

  const mouseY = e.clientY - svgRect.top;

  const targetY = mouseY - centerY;

  const stiffness = 0.06;
  const damping = 0.55;

  const dy = targetY - y[draggedIndex];
  v[draggedIndex] += dy * stiffness;
  v[draggedIndex] *= damping;
});

window.addEventListener("mouseup", () => {
  isDraggingPoint = false;
  draggedIndex = null;
});

// step() is now kicked off from beginExperience() once the user clicks
// or presses spacebar, instead of firing immediately on page load.

const styleVideo = document.getElementById("styleVideo");

window.addEventListener("click", () => {
  styleVideo.style.display =
    styleVideo.style.display === "none" ? "block" : "none";
});NeedYouTonight