export const LETTERS = [
  "א","ב","ג","ד","ה","ו","ז","ח","ט","י","כ","ל","מ","נ","ס","ע","פ","צ","ק","ר","ש","ת",
  "ך","ם","ן","ף","ץ"
];

export const LETTER_NAMES = {
  "א": "אָלֶף",
  "ב": "בֵּית",
  "ג": "גִּימֶל",
  "ד": "דָּלֶת",
  "ה": "הֵא",
  "ו": "וָו",
  "ז": "זַיִן",
  "ח": "חֵית",
  "ט": "טֵית",
  "י": "יוֹד",
  "כ": "כַּף",
  "ל": "לָמֶד",
  "מ": "מֵם",
  "נ": "נוּן",
  "ס": "סָמֶךְ",
  "ע": "עַיִן",
  "פ": "פֵּא",
  "צ": "צַדִּי",
  "ק": "קוֹף",
  "ר": "רֵישׁ",
  "ש": "שִׁין",
  "ת": "תָּו",
  "ך": "כַּף סוֹפִית",
  "ם": "מֵם סוֹפִית",
  "ן": "נוּן סוֹפִית",
  "ף": "פֵּא סוֹפִית",
  "ץ": "צַדִּי סוֹפִית"
};

// Example words. Keep kid-friendly and short. Includes nikud for clarity.
export const EXAMPLES = {
  "א": [{word:"אַרְיֵה", emoji:"🦁"}, {word:"אִמָּא", emoji:"👩‍🍼"}],
  "ב": [{word:"בַּלּוֹן", emoji:"🎈"}, {word:"בָּא", emoji:"👣"}],
  "ג": [{word:"גֶּלֶד", emoji:"🧊"}, {word:"גָּמָל", emoji:"🐫"}],
  "ד": [{word:"דֶּגֶל", emoji:"🚩"}, {word:"דָּבָשׁ", emoji:"🍯"}],
  "ה": [{word:"הַר", emoji:"⛰️"}, {word:"הוּא", emoji:"🧒"}],
  "ו": [{word:"וָו", emoji:"🪝"}, {word:"וְרֹד", emoji:"🌹"}],
  "ז": [{word:"זֵבְרָה", emoji:"🦓"}, {word:"זַיִת", emoji:"🫒"}],
  "ח": [{word:"חָתוּל", emoji:"🐱"}, {word:"חַלָּב", emoji:"🥛"}],
  "ט": [{word:"טַיִס", emoji:"🛫"}, {word:"טוּב", emoji:"✨"}],
  "י": [{word:"יֶלֶד", emoji:"🧒"}, {word:"יוֹם", emoji:"☀️"}],
  "כ": [{word:"כּוֹבַע", emoji:"👒"}, {word:"כַּד", emoji:"🏺"}],
  "ל": [{word:"לֵב", emoji:"❤️"}, {word:"לוּחַ", emoji:"🧮"}],
  "מ": [{word:"מַיִם", emoji:"💧"}, {word:"מֶלֶךְ", emoji:"🤴"}],
  "נ": [{word:"נֵר", emoji:"🕯️"}, {word:"נָחָשׁ", emoji:"🐍"}],
  "ס": [{word:"סֵפֶר", emoji:"📖"}, {word:"סוּס", emoji:"🐴"}],
  "ע": [{word:"עֵץ", emoji:"🌳"}, {word:"עוּגָה", emoji:"🍰"}],
  "פ": [{word:"פַּרְפָּר", emoji:"🦋"}, {word:"פִּיל", emoji:"🐘"}],
  "צ": [{word:"צִפּוֹר", emoji:"🐦"}, {word:"צֶבַע", emoji:"🎨"}],
  "ק": [{word:"קֶשֶׁת", emoji:"🌈"}, {word:"קוּפְסָה", emoji:"📦"}],
  "ר": [{word:"רֶכֶב", emoji:"🚗"}, {word:"רִמּוֹן", emoji:"🍎"}],
  "ש": [{word:"שֶׁמֶשׁ", emoji:"☀️"}, {word:"שָׁלוֹם", emoji:"🕊️"}],
  "ת": [{word:"תַּפּוּחַ", emoji:"🍎"}, {word:"תֹּם", emoji:"🙂"}],
  // finals share examples with their base
  "ך": [{word:"מֶלֶךְ", emoji:"🤴"}],
  "ם": [{word:"שָׁם", emoji:"📍"}],
  "ן": [{word:"עָן", emoji:"🙂"}],
  "ף": [{word:"כֶּסֶף", emoji:"💰"}],
  "ץ": [{word:"עֵץ", emoji:"🌳"}]
};

export const NIKKUD = [
  { sign:"ַ", name:"פַּתַח", example:"בַּלּוֹן" },
  { sign:"ָ", name:"קָמַץ", example:"שָׁלוֹם" },
  { sign:"ֶ", name:"סֶגוֹל", example:"סֶפֶר" },
  { sign:"ֵ", name:"צֵירֵי", example:"לֵב" },
  { sign:"ִ", name:"חִירִיק", example:"חִתּוּל" },
  { sign:"ֹ", name:"חֹלָם", example:"שׁוֹק" },
  { sign:"ֻ", name:"קֻבּוּץ", example:"סֻכָּה" },
  { sign:"ְ", name:"שְׁוָא", example:"מְלֶכֶת" }
];