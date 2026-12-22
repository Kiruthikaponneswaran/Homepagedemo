export const videos = [
  ["Rider Diaries: A Morning at the Stables", "Yesterday · 5:57"],
  ["Rider Diaries: Training for the Long Ride", "5 days ago · 4:51"],
  ["Rider Diaries: My First Championship", "5 days ago · 4:21"],
  ["Rider Diaries: Caring for Your Horse", "5 days ago · 4:22"],
  ["Season Highlights: Desert Endurance", "13 Dec 2026 · 3:48"],
  ["Trainer Talk: Preparing a Winning Team", "2:49"],
].map(([title, meta], i) => ({ title, meta, img: `img/v${i + 1}.jpg` }));

export const channels = [
  ["YAS TV", "yas-tv"], ["Abu Dhabi Sports 1", "abu-dhabi-sports"], ["Abu Dhabi Sports 2", "abu-dhabi-sports"],
  ["YAS Extra", "yas-extra"], ["AD Sports Extra", "abu-dhabi-sports"],
];

const uae = "UAE · Abu Dhabi";
export const events = [
  ["R100", "bh", "Sample Desert Ride", "BRN · Bahrain", "24–26 Dec 2026", "CEI2* 120"],
  ["R101", "qa", "Sample Coastal Challenge", "QAT · Qatar", "25–26 Dec 2026", "CEI2* 120"],
  ["R102", "ae", "Sample Owners Cup", uae, "26 Dec 2026", "CEN 120 km"],
  ["R103", "kw", "Sample Winter Trail", "KUW · Kuwait", "26 Dec 2026", "CEI1* 100"],
  ["R104", "ae", "Sample Ladies Cup", uae, "27 Dec 2026", "CEN 100 km"],
  ["R105", "us", "Sample Valley Ride", "USA · United States of America", "27–28 Dec 2026", "CEI3* 160"],
  ["R106", "ae", "Sample Open Cup", uae, "28 Dec 2026", "CEN 100 km"],
  ["R107", "ae", "Sample Season Final", uae, "29 Dec 2026", "CEN 120 km"],
].map(([round, flag, race, place, date, category]) => ({ round, flag, race, place, date, category }));

export const news = [
  "Riding federation welcomes new committee members",
  "New president shares plans for the coming season",
  "Young rider takes the national cup in a close finish",
  "Endurance village to host the winter ladies ride",
  "Late charge secures victory in the feature mile",
  "Mobile app update adds live tracking and results",
].map((title, i) => ({ title, img: `img/n${i + 1}.jpg` }));

export const topPartners = ["eiev-village", "dotcom", "eiev-media", "alfares"];
export const partners = ["president-cup", "abu-dhabi-festival", "ladies-endurance-cup", "mbm-endurance-cup", "zayed-bin-mansoor-cup", "fatma-bint-mansoor-cup", "emirates-arabian-horses-cup", "eid-al-etihad-cup", "al-wathba-stables", "yas-racing", "buzzen", "partner-icon"];