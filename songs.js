// The tunes of Soakybara, read by music.js. Numbers are steps of the scale, ' an octave up, - holds, . rests, | bar.
const SONGS = {
  spa: { // the bath house at rest: a flute, a koto and steam
    bpm: 82, key: 62, sing: 12, swing: .1, lead: ['flute', 'pluck', 'bell'], form: ['I', 'A', 'B', 'A+', 'B'],
    parts: {
      I: { ch: '1 6', mel: '. . . . . . . . | . . . . . . . .' },
      A: { ch: '1 6 4 5 1 6 2 5', mel: "5 - 6 5 3 - - - | 6 - 1' 6 3 - - - | 1' - 6 - 1' - 2' - | 2' - - - 5 - . . | 3' - 2' 1' 5 - - - | 6 - 1' - 3' - - - | 2' - 1' 2' 6 - - - | 5 - 6 - 5 - . ." },
      B: { ch: '4 1 4 1 6 3 2 5', mel: "1' - - 6 1' - 2' - | 3' - - 5 3' - - - | 6 - 1' - 6 - 5 - | 3 - 5 - 1' - - - | 3' - 2' 1' 6 - 1' - | 7 - - 5 3 - 5 - | 6 - 1' - 2' - - - | 5 - - - . . . ." },
    },
    comp: { ins: 'pluck', pat: '0 . 2 . 1 . 2 .', oct: 0, v: .06, len: 2.4 }, pad: { ins: 'soft', v: .017 }, bass: { pat: '0 . . . . . . .', v: .2, len: 5 },
    drums: { kick: 'o...............', brush: '....x.......x...', block: '..............x.' },
  },
  puzzle: { // sorting fruit: light and never in the way
    bpm: 94, key: 60, swing: .1, sing: 12, lead: ['marimba', 'kalimba', 'pluck'], form: ['I', 'A', 'B', 'A', 'B+'],
    parts: {
      I: { ch: '1 5', mel: '. . . . . . . . | . . . . . . . .' },
      A: { ch: '1 3 4 1 6 3 2 5', mel: "3 . 5 . 1' . 5 . | 7 . 5 . 3 - . . | 6 . 4 . 6 . 1' . | 5 . 3 . 5 - . . | 1' . 6 . 3 . 6 . | 5 . 7 . 5 - . . | 4 . 6 . 2' . 1' . | 7 . 5 . 2 - . ." },
      B: { ch: '4 5 1 6 4 5 1 1', mel: "1' - 6 - 4 - 6 - | 2' - 7 - 5 - 7 - | 3' - 1' - 5 - 1' - | 6 - - - 3 - 6 - | 6 1' 4' - 1' - 6 - | 7 2' 5' - 2' - 7 - | 3' - 2' - 1' - 5 - | 1' - - - . . . ." },
    },
    comp: { ins: 'pluck', pat: '. 1 2 . . 1 2 .', oct: 0, v: .05 }, pad: { ins: 'soft', v: .013 }, bass: { pat: '0 . . . 5 . . .', v: .19, len: 2.2 },
    drums: { kick: 'x.......x.......', shake: 'o.o.x.o.o.o.x.o.', block: '...o......o.....' },
  },
};
