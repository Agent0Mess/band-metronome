// The band's songs. Each section: name, goal tempo in quarter notes per minute, bars.
// Bars are written like "4/4 x8" or "2/4, 4/4 x2". Sections with the same name share one saved tempo.
// Keep each id as it is: every player's saved tempos belong to it.
const BAND_SONGS = [
  {
    id: "ethical-shocking",
    title: "Ethical Shocking",
    sections: [
      ["A", 176, "4/4, 5/4, 4/4, 5/4, 4/4, 5/4, 4/4"],
      ["B1", 176, "2/4, 4/4 x2, 2/4, 4/4 x2, 2/4, 4/4, 2/4, 4/4 x2"],
      ["B2", 176, "2/4, 4/4 x2, 2/4, 4/4 x2, 2/4, 4/4, 2/4, 4/4 x2"],
      ["C1", 176, "2/4, 4/4 x2, 2/4, 4/4 x2, 2/4, 4/4 x2"],
      ["C2", 176, "4/4 x4"],
      ["C3", 176, "4/4 x4"],
      ["C2", 176, "4/4 x11"],
      ["B2", 176, "2/4, 4/4 x2, 2/4, 4/4 x2, 2/4, 4/4, 2/4, 4/4 x2"],
      ["B2", 176, "2/4, 4/4 x2, 2/4, 4/4 x2, 2/4, 4/4, 2/4, 4/4 x3"],
      ["D1", 176, "4/4 x8"],
      ["D2", 176, "4/4 x8"],
      ["E1", 176, "4/4 x17"],
      ["E2", 176, "4/4 x18"],
      ["A", 176, "4/4, 5/4, 4/4, 5/4, 4/4, 5/4, 4/4 x3"],
      ["F1", 176, "4/4 x5, 6/4 x2, 3/4 x8"],
      ["F2", 176, "3/4 x4, 4/4, 3/4 x4, 4/4, 3/4 x4, 4/4, 3/4 x9"]
    ]
  }
];
