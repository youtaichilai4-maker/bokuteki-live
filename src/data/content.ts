import type { Article, EditionInfo } from "@/types/content";

export const edition: EditionInfo = {
  volume: 1,
  issue: 1,
  edition: "KYOTO EDITION",
  date: "Friday, March 27, 2026",
};

export const mainArticle: Article = {
  headline: "アメリカからあのグループがついに引退来日公演？？",
  subheadline:
    "牧歌的な家、ラストライブを京都で開催 — ファンの間に衝撃と感動が広がる",
  byline: "THE BOKKATEKI TIMES 特派員",
  dateline: "京都",
  body: [
    "京都のライブハウス「ホンキートンク」にて、アカペラグループ「牧歌的な家」が最後のステージに立つことが判明した。関係者への取材によると、メンバーは長い協議の末にこの決断に至ったという。",
    { type: "image", src: "/images/S__173006881.jpg", caption: "会場となるHonky Tonk" },
    "牧歌的な家は、アメリカの人気アカペラグループ Home Free のカバーバンドとして結成。その力強いハーモニーとユーモアあふれるパフォーマンスで、多くのファンを魅了してきた。",
    { type: "image", src: "/images/S__173006889.jpg", caption: "店内はアメリカンな雰囲気" },
    "最終公演は2026年3月27日（金）、京都・ホンキートンクにて開催される。チケット情報は追って発表されるとのこと。長年の活動に幕を下ろすこの歴史的イベントに、ファンからは既に大きな反響が寄せられている。",
    { type: "link", text: "特設サイトはこちら", url: "https://bokuteki-live.vercel.app/" },
    { type: "image", src: "/images/S__173006898.jpg" },
    "「最後のステージだからこそ、全力で楽しんでもらいたい」——メンバーからのコメントが紙面に届いた。会場には限定グッズの販売も予定されており、まさにファン必見の一夜となりそうだ。",
    { type: "link", text: "参加希望アンケートフォーム", url: "https://forms.gle/Kb5ZCrAJZKM4RbwF7" },
    { type: "image", src: "/images/S__173006899.jpg" },
    { type: "image", src: "/images/S__173006910.jpg" },
    { type: "image", src: "/images/S__173006914.jpg" },
    { type: "image", src: "/images/S__173006915.jpg" },
    { type: "image", src: "/images/S__173006917.jpg" },
  ],
};

export const sideArticles: Article[] = [
  {
    headline: "Live Information",
    body: [
      "日時：3/27(金) 14:30-",
      "場所：Honky Tonk",
      "地下鉄国際会館駅から徒歩15分",
      { type: "link", text: "📍 Google Maps", url: "https://maps.app.goo.gl/FGsjrMtkqwKu9FrRA?g_st=ic" },
      "料金：3000円",
      "(ワンドリンク、軽食付)",
    ],
  },
  {
    headline: "Home Free とは何者か",
    body: [
      "Home Free はアメリカ・ミネソタ州出身の5人組アカペラグループ。カントリー・ミュージックを中心に、楽器を一切使わない歌声だけのパフォーマンスで全米を席巻。NBC「The Sing-Off」シーズン4で優勝し一躍有名に。",
    ],
  },
];

export const motto = "All the News That's Fit to Sing";

// English-only cover page (the front page you see before turning)
export const coverPage = {
  mainHeadline: "NATION CELEBRATES AS HISTORIC ACCORD IS SIGNED",
  mainSubheadline:
    "Leaders Gather in Capital for Ceremony Marking End of Prolonged Negotiations",
  mainBody:
    "WASHINGTON — In a ceremony attended by dignitaries from across the globe, representatives of twelve nations affixed their signatures to a landmark agreement that concludes nearly three years of intensive diplomatic negotiations. The accord, which establishes a comprehensive framework for cultural exchange and mutual economic cooperation, was hailed by observers as a triumph of patient diplomacy over partisan division. Speaking from the steps of the conference hall, the chief negotiator described the moment as one that would be remembered by future generations.",
  columns: [
    {
      headline: "HARVEST YIELDS EXCEED ALL EXPECTATIONS",
      body: "KANSAS CITY — Agricultural officials across the Great Plains region have reported record-breaking harvest yields for the third consecutive quarter, attributing the surplus to favorable weather patterns and advances in modern farming techniques. Grain elevators along the central corridor are operating at near full capacity as producers rush to store the abundant crop before the onset of winter conditions. County extension agents have advised farmers to consider diversified storage options.",
    },
    {
      headline: "RAILROAD EXPANSION OPENS WESTERN TERRITORIES",
      body: "The completion of the new transcontinental rail spur has connected remote western communities to the nation's commercial heartland for the first time. Officials estimate that transit times for both passengers and freight will be reduced by nearly forty percent, a development that promises to transform the economic landscape of several previously isolated townships and settlements.",
    },
    {
      headline: "OPERA SEASON OPENS TO STANDING OVATION",
      body: "The Metropolitan Opera inaugurated its new season with a magnificent production of Verdi's Aida that drew thunderous applause from a capacity audience. Soprano Maria del Valle, making her debut in the title role, was praised by critics for the remarkable power and clarity of her performance throughout the demanding four-act work.",
    },
    {
      headline: "ADVANCES IN TELEGRAPH TECHNOLOGY PROMISE FASTER COMMUNICATION",
      body: "Engineers at the Western Electric Company have demonstrated a new apparatus capable of transmitting messages at speeds previously thought impossible. The device, which employs a novel system of relay stations, could revolutionize commercial and personal correspondence across the continent within the coming decade.",
    },
  ],
  classifieds:
    "FOR SALE — 40 acres prime farmland, well-watered, fenced. Box 221. — WANTED — Experienced ranch hands for spring cattle drive. Good wages. Apply Bar-T Ranch, Abilene. — LOST — Brown leather satchel near Union Station, containing personal papers. Reward offered. — ROOMS — Clean furnished rooms, country air, home cooking. Mrs. Patterson's Boarding House. — PIANO INSTRUCTION — Professor Heinrich offers lessons in the European method. Beginners welcome.",
};

export const weatherReport = {
  headline: "WEATHER",
  body: "京都 — 晴れ時々音楽。夜はハーモニーが響く見込み。歌声注意報発令中。",
};

// Filler English articles — surrounding the main Japanese article
// to create the "discovered within a real newspaper" effect
export const fillerArticles = {
  top: [
    {
      headline: "CONGRESS DEBATES NEW TRADE TARIFFS WITH PACIFIC NATIONS",
      body: "WASHINGTON — Members of the Senate Finance Committee gathered yesterday to discuss proposed amendments to the existing trade framework governing imports from Pacific Rim nations. The proposed legislation, which has drawn criticism from both sides of the aisle, would impose graduated tariffs on manufactured goods while maintaining current agricultural exemptions. Senator Margaret Collins of Oregon expressed concern over potential retaliatory measures, noting that several key trading partners have already signaled displeasure with the proposed changes. The committee is expected to issue its final recommendations before the end of the current session.",
    },
    {
      headline: "LOCAL THEATER TROUPE ANNOUNCES SPRING SEASON",
      body: "The Metropolitan Players have unveiled an ambitious spring lineup featuring five productions ranging from classical Shakespeare to contemporary works by emerging playwrights. Artistic director Harold Pemberton described the season as 'a bridge between tradition and innovation,' noting that ticket pre-sales have already exceeded last year's figures by a considerable margin.",
    },
  ],
  left: [
    {
      headline: "MARKETS RISE ON FAVORABLE EMPLOYMENT DATA",
      body: "NEW YORK — Wall Street responded enthusiastically to Friday's employment report, which showed the economy added substantially more positions than analysts had predicted. The broad-market index climbed steadily throughout the morning session before settling at a new quarterly high. Bond yields remained stable as investors digested the implications for monetary policy. Several prominent economists suggested the figures indicate sustained economic resilience, though cautioned that seasonal adjustments may have inflated the headline number. Trading volume was notably above average for the period.",
    },
    {
      headline: "NEW BRIDGE PROJECT APPROVED",
      body: "City planners have approved the construction of a pedestrian bridge connecting the downtown arts district with the riverside promenade. The structure, designed by the award-winning architectural firm of Hargrove & Associates, will feature a distinctive cable-stayed design.",
    },
    {
      headline: "SYMPHONY ORCHESTRA TO PERFORM RARE MAHLER CYCLE",
      body: "Music lovers will have the rare opportunity to hear all nine completed symphonies of Gustav Mahler performed over the course of a single month. Conductor Elena Vasquez has assembled an expanded roster of musicians for the endeavor, calling it the most ambitious undertaking in the ensemble's history.",
    },
  ],
  right: [
    {
      headline: "EXHIBITION SHOWCASES INDUSTRIAL PHOTOGRAPHY",
      body: "A new exhibition at the Municipal Gallery of Art features rarely seen photographs documenting the transformation of the American industrial landscape. Curator James Whitfield has assembled over two hundred prints spanning six decades of manufacturing history, from steel mills to silicon foundries.",
    },
    {
      headline: "UNIVERSITY RESEARCH YIELDS BREAKTHROUGH IN ACOUSTICS",
      body: "Scientists at the Institute of Applied Physics have published findings that could revolutionize concert hall design. The research team, led by Professor Alistair Novak, demonstrated that precisely calculated micro-perforations in wall panels can eliminate problematic resonances without sacrificing warmth or presence in the overall sound profile.",
    },
    {
      headline: "CLASSIFIED ADVERTISEMENTS",
      body: "FOR SALE — Steinway & Sons Model B grand piano, 1962, meticulously maintained, original ivory keys. Inquire at box 4412. — WANTED — Experienced choral director for community ensemble. Must be familiar with both sacred and secular repertoire. Apply in writing to the Musical Society. — ROOMS TO LET — Furnished apartments near the concert hall district, suitable for visiting musicians.",
    },
  ],
  bottom: [
    {
      headline: "EDITORIAL: THE ENDURING POWER OF LIVE PERFORMANCE",
      body: "In an age of digital reproduction and artificial approximation, there remains something irreducibly vital about the experience of live musical performance. The shared breath of an audience, the visible effort of the performer, the unrepeatable quality of each moment as it passes — these constitute a form of communion that no recording, however faithful, can replicate. We urge our readers to support their local venues and attend performances whenever the opportunity presents itself. The arts sustain our civilization.",
    },
  ],
};
