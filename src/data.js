export const videos = [
  ["Beyond The Ride— Stories from Lebanon", "Yesterday · 5:57"],
  ["Beyond The Ride— Stories from Argentina", "5 days ago · 4:51"],
  ["Beyond the Ride—Stories from Syria", "5 days ago · 4:21"],
  ["Beyond The Ride—Stories from France", "5 days ago · 4:22"],
  ["The Official Film | H.H. Sheikha Fatima Bint...", "13 Dec 2026 · 3:48"],
  ["Behind the Podium: Trainers of the Winning...", "2:49"],
].map(([title, meta], i) => ({ title, meta, img: `img/v${i + 1}.jpg` }));

export const channels = [
  ["YAS TV", "yas-tv"], ["Abu Dhabi Sports 1", "abu-dhabi-sports"], ["Abu Dhabi Sports 2", "abu-dhabi-sports"],
  ["YAS Extra", "yas-extra"], ["AD Sports Extra", "abu-dhabi-sports"],
];

const cup = "HH The President of United Arab Emirates Endurance";
const uae = "UAE · Butheeb, Abu Dhabi";
export const events = [
  ["R100", "bh", "Sakhir, Bahrain International Endurance Village", "BRN · Bahrain", "24–26 Dec 2026", "CEI2* 120 CIM · CEI1* 100 +2"],
  ["R101", "qa", "Doha, Mesaieed", "QAT · Qatar", "25–26 Dec 2026", "CEI2* 120"],
  ["R102", "ae", `CEN 120 km ${cup} Cup for Private Owners`, uae, "26 Dec 2026", "CEN 120 km"],
  ["R103", "kw", "Kabd", "KUW · Kuwait", "26 Dec 2026", "CEI2* 120 CIM · CEI1* 100"],
  ["R104", "ae", `CEN 100 km ${cup} Cup for ladies`, uae, "27 Dec 2026", "CEN 100 km"],
  ["R105", "us", "Dunnellon FL", "USA · United States of America", "27–28 Dec 2026", "CEI3* 160 · CEI2* 120 CIM +4"],
  ["R106", "ae", `CEN 100 km ${cup} Giants Cup(75kg body weig...`, uae, "28 Dec 2026", "CEN 100 km"],
  ["R107", "ae", `CEN 120 km ${cup} Cup`, uae, "29 Dec 2026", "CEN 120 km"],
].map(([round, flag, race, place, date, category]) => ({ round, flag, race, place, date, category }));

export const news = [
  "Sultan Mohammed Khalifa Al Yahyai becomes first Emirati elected FEI...",
  "Sabrina Ibáñez becomes the first Central American to lead the FEI",
  "Noura Al Qubaisi wins Eid Al Etihad Cup by four seconds",
  "EIEV to host 120 km HH Sheikha Fatima bint Mubarak Ladies Endurance Cup",
  "Disco Time comes from fifth to win the Cigar Mile at Belmont Park",
  "EIEV App update puts live ride tracking and results in one place",
].map((title, i) => ({ title, img: `img/n${i + 1}.jpg` }));

export const topPartners = ["eiev-village", "dotcom", "eiev-media", "alfares"];
export const partners = ["president-cup", "abu-dhabi-festival", "ladies-endurance-cup", "mbm-endurance-cup", "zayed-bin-mansoor-cup", "fatma-bint-mansoor-cup", "emirates-arabian-horses-cup", "eid-al-etihad-cup", "al-wathba-stables", "yas-racing", "buzzen", "partner-icon"];