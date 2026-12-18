"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
    { id:1, code:"JE01", name:"東京駅"},
    { id:2, code:"JE07", name:"舞浜駅"},
    { id:3, code:"JE12", name:"新習志野駅"},
    { id:4, code:"JE13", name:"幕張豊砂駅"},
    { id:5, code:"JE14", name:"海浜幕張駅"},
    { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
    res.render('db1', { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市git pushモノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

let beatboxer = [
  {
    id: 1,
    name: "RIVER'",
    country: "フランス・コロンビア",
    preliminary: 4,
    technique: "アルペジオ",
    achievement: "Grand Beatbox Battle 2023 1st Place (Solo)",
    result: "1位"
  },
  {
    id: 2,
    name: "D-low",
    country: "イギリス",
    preliminary: 7,
    technique: "D-lowジッパー",
    achievement: "Grand Beatbox Battle 2019 1st Place (Solo)",
    result: "2位"
  },
  {
    id: 3,
    name: "BlackRoll",
    country: "イタリア",
    preliminary: 6,
    technique: "ファートベース",
    achievement: "Florida Beatbox Battle 2025 1st Place (Solo)",
    result: "3位"
  },
  {
    id: 4,
    name: "KAJI",
    country: "日本",
    preliminary: 1,
    technique: "ケノゼンベース",
    achievement: "Beatland Beatbox Battle 2023 1st Place (Solo)",
    result: "4位"
  },
  {
    id: 5,
    name: "Astron",
    country: "アルゼンチン・チリ",
    preliminary: 3,
    technique: "ホイッスル",
    achievement: "Maestro Beatbox America 2026 1st Place (Solo)",
    result: "Top8"
  },
  {
    id: 6,
    name: "Footbox G",
    country: "ベルギー",
    preliminary: 2,
    technique: "スピットスネア",
    achievement: "6th Beatbox Battle World Championship 1st Place (Men Solo)",
    result: "Top8"
  },
  {
    id: 7,
    name: "H-has",
    country: "韓国",
    preliminary: 8,
    technique: "ピッチコントロール",
    achievement: "Korea Beatbox Championship 2024 1st Place (Solo)",
    result: "Top8"
  },
  {
    id: 8,
    name: "King Inertia",
    country: "アメリカ",
    preliminary: 5,
    technique: "インワードベース",
    achievement: "German Beatbox Championship 2026 1st Place (Solo Global)",
    result: "Top8"
  }
];

// GBB2026 選手一覧
app.get("/gbb2026", (req, res) => {
  res.render('gbb2026', {data: beatboxer});
});

// 新規登録フォーム
app.get("/gbb2026/new", (req, res) => {
  res.render('gbb2026_form', {
    data: {},
    action: "/gbb2026",
    title: "選手の新規登録"
  });
});

// 新規登録処理
app.post("/gbb2026", (req, res) => {
const newData = {
id: beatboxer.length > 0
? Math.max(...beatboxer.map(x => x.id)) + 1
: 1,
name: req.body.name,
country: req.body.country,
preliminary: req.body.preliminary,
technique: req.body.technique,
achievement: req.body.achievement,
result: req.body.result
};

beatboxer.push(newData);
res.redirect("/gbb2026");
});

// 編集フォーム
app.get("/gbb2026/:number/edit", (req, res) => {
  const number = Number(req.params.number);
  const detail = beatboxer.find(x => x.id === number);

  if (!detail) return res.redirect("/gbb2026");

  res.render('gbb2026_form', {
    data: detail,
    action: "/gbb2026/" + number + "/update",
    title: "選手情報の編集"
  });
});

// 更新処理
app.post("/gbb2026/:number/update", (req, res) => {
  const number = Number(req.params.number);
  const detail = beatboxer.find(x => x.id === number);

  if (!detail) return res.redirect("/gbb2026");

  detail.name = req.body.name;
  detail.country = req.body.country;
  detail.preliminary = req.body.preliminary;
  detail.technique = req.body.technique;
  detail.achievement = req.body.achievement;
  detail.result = req.body.result;

  res.redirect("/gbb2026/" + number);
});

// 削除処理
app.post("/gbb2026/:number/delete", (req, res) => {
  const number = Number(req.params.number);

  beatboxer = beatboxer.filter(x => x.id !== number);

  res.redirect("/gbb2026");
});

// 選手詳細
app.get("/gbb2026/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = beatboxer.find(x => x.id === number);

  if (!detail) return res.redirect("/gbb2026");

  res.render('gbb2026_detail', {data: detail});
});

// ==============================
// GBB Solo 歴代優勝者データ
// ==============================

// ==============================
// GBB Solo 歴代優勝者データ
// ==============================

let champions = [
  {
    id: 1,
    year: 2009,
    name: "Marzel",
    country: "スイス",
    achievement: "2006 Swiss Beatbox Battle Solo 準優勝"
  },
  {
    id: 2,
    year: 2010,
    name: "Marzel",
    country: "スイス",
    achievement: "2009 GBB Solo 優勝"
  },
  {
    id: 3,
    year: 2011,
    name: "SkilleR",
    country: "ブルガリア",
    achievement: "2012 GBB Solo 準優勝"
  },
  {
    id: 4,
    year: 2012,
    name: "Ball-Zee",
    country: "イギリス",
    achievement: "2013 UK Beatbox Championships Solo 優勝"
  },
  {
    id: 5,
    year: 2013,
    name: "Dharni",
    country: "シンガポール",
    achievement: "2011 Vokal Total Emperor of the Mic 優勝"
  },
  {
    id: 6,
    year: 2014,
    name: "Dharni",
    country: "シンガポール",
    achievement: "2013 GBB Solo 優勝"
  },
  {
    id: 7,
    year: 2015,
    name: "Gene Shinozaki",
    country: "アメリカ",
    achievement: "2015 American Beatbox Championships 2v2 優勝（Spiderhorse）"
  },
  {
    id: 8,
    year: 2016,
    name: "Kenny Urban",
    country: "アメリカ",
    achievement: "2015 USA Beatbox Championships Solo 準優勝"
  },
  {
    id: 9,
    year: 2017,
    name: "NaPoM",
    country: "アメリカ",
    achievement: "2023 One One Battle International Solo 優勝"
  },
  {
    id: 10,
    year: 2018,
    name: "Codfish",
    country: "オーストラリア",
    achievement: "2017 Australian Beatbox Championships Solo 優勝"
  },
  {
    id: 11,
    year: 2019,
    name: "D-low",
    country: "イギリス",
    achievement: "2018 UK Beatbox Championships Solo 優勝，World Beatbox Classic Solo 優勝"
  },
  {
    id: 12,
    year: 2020,
    name: "Zer0",
    country: "アゼルバイジャン",
    achievement: "GBB Online 2020 Solo 優勝"
  },
  {
    id: 13,
    year: 2021,
    name: "Colaps",
    country: "フランス",
    achievement: "2021 One One Battle International Solo 優勝"
  },
  {
    id: 14,
    year: 2023,
    name: "RIVER'",
    country: "フランス・コロンビア",
    achievement: "2023 Vokal Total Solo 優勝，2020 Florida Beatbox Battle Solo 優勝"
  },
  {
    id: 15,
    year: 2024,
    name: "Julard",
    country: "フランス",
    achievement: "2023 GBB Under 18 優勝"
  },
  {
    id: 16,
    year: 2025,
    name: "PACMax",
    country: "フランス",
    achievement: "2025 French Beatbox Championship Solo 優勝，BeatCity Japan Solo 優勝"
  },
  {
    id: 17,
    year: 2026,
    name: "RIVER'",
    country: "フランス・コロンビア",
    achievement: "2023 Vokal Total Solo 優勝，2023 GBB Tag Team 優勝（Rogue Wave）"
  }
];

// ==============================
// 一覧表示
// ==============================

app.get("/gbb_history", (req, res) => {
  res.render("gbb_history", {
    data: champions
  });
});

// ==============================
// 新規登録フォーム
// ==============================

app.get("/gbb_history/new", (req, res) => {
  res.render("gbb_history_form", {
    data: {},
    action: "/gbb_history",
    title: "新規登録"
  });
});

// ==============================
// 新規登録処理
// ==============================

app.post("/gbb_history", (req, res) => {
  const newData = {
    id: champions.length > 0
      ? Math.max(...champions.map(x => x.id)) + 1
      : 1,

    year: Number(req.body.year),
    name: req.body.name,
    country: req.body.country,
    achievement: req.body.achievement
  };

  champions.push(newData);

  res.redirect("/gbb_history");
});

// ==============================
// 編集フォーム
// ==============================

app.get("/gbb_history/:id/edit", (req, res) => {
  const id = Number(req.params.id);

  const detail = champions.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/gbb_history");
  }

  res.render("gbb_history_form", {
    data: detail,
    action: "/gbb_history/" + id + "/update",
    title: "優勝者情報の編集"
  });
});

// ==============================
// 更新処理
// ==============================

app.post("/gbb_history/:id/update", (req, res) => {
  const id = Number(req.params.id);

  const detail = champions.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/gbb_history");
  }

  detail.year = Number(req.body.year);
  detail.name = req.body.name;
  detail.country = req.body.country;
  detail.achievement = req.body.achievement;

  res.redirect("/gbb_history/" + id);
});

// ==============================
// 削除処理
// ==============================

app.post("/gbb_history/:id/delete", (req, res) => {
  const id = Number(req.params.id);

  champions = champions.filter(x => x.id !== id);

  res.redirect("/gbb_history");
});

// ==============================
// 詳細表示
// ==============================

app.get("/gbb_history/:id", (req, res) => {
  const id = Number(req.params.id);

  const detail = champions.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/gbb_history");
  }

  res.render("gbb_history_detail", {
    data: detail
  });
});

// ==============================
// FIFA男子世界ランキング TOP10
// ==============================

let fifaTeams = [
  {
    id:1,
    country:"スペイン",
    points:2004.48,
    rank:1,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:2
  },
  {
    id:2,
    country:"アルゼンチン",
    points:1966.13,
    rank:2,
    confederation:"CONMEBOL（南米サッカー連盟）",
    worldCupWins:3
  },
  {
    id:3,
    country:"フランス",
    points:1950.82,
    rank:3,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:2
  },
  {
    id:4,
    country:"イングランド",
    points:1938.90,
    rank:4,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:1
  },
  {
    id:5,
    country:"モロッコ",
    points:1809.37,
    rank:5,
    confederation:"CAF（アフリカサッカー連盟）",
    worldCupWins:0
  },
  {
    id:6,
    country:"ポルトガル",
    points:1801.28,
    rank:6,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:0
  },
  {
    id:7,
    country:"ブラジル",
    points:1800.91,
    rank:7,
    confederation:"CONMEBOL（南米サッカー連盟）",
    worldCupWins:5
  },
  {
    id:8,
    country:"ベルギー",
    points:1790.37,
    rank:8,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:0
  },
  {
    id:9,
    country:"オランダ",
    points:1774.06,
    rank:9,
    confederation:"UEFA（欧州サッカー連盟）",
    worldCupWins:0
  },
  {
    id:10,
    country:"コロンビア",
    points:1735.90,
    rank:10,
    confederation:"CONMEBOL（南米サッカー連盟）",
    worldCupWins:0
  }
];

// FIFAランキング一覧
app.get("/fifa", (req, res) => {
  const data = [...fifaTeams].sort(
    (a, b) => Number(a.rank) - Number(b.rank)
  );

  res.render("fifa", {data: data});
});

// 新規登録フォーム
app.get("/fifa/new", (req, res) => {
  res.render("fifa_form", {
    data: {},
    action: "/fifa",
    title: "代表チームの新規登録"
  });
});

// 新規登録処理
app.post("/fifa", (req, res) => {
  const newId = fifaTeams.length > 0
    ? Math.max(...fifaTeams.map(x => x.id)) + 1
    : 1;

  const newData = {
    id: newId,
    country: req.body.country,
    points: Number(req.body.points),
    rank: Number(req.body.rank),
    confederation: req.body.confederation,
    worldCupWins: Number(req.body.worldCupWins)
  };

  fifaTeams.push(newData);

  res.redirect("/fifa");
});

// 編集フォーム
app.get("/fifa/:id/edit", (req, res) => {
  const id = Number(req.params.id);
  const detail = fifaTeams.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/fifa");
  }

  res.render("fifa_form", {
    data: detail,
    action: "/fifa/" + id + "/update",
    title: "代表チーム情報の編集"
  });
});

// 更新処理
app.post("/fifa/:id/update", (req, res) => {
  const id = Number(req.params.id);
  const detail = fifaTeams.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/fifa");
  }

  detail.country = req.body.country;
  detail.points = Number(req.body.points);
  detail.rank = Number(req.body.rank);
  detail.confederation = req.body.confederation;
  detail.worldCupWins = Number(req.body.worldCupWins);

  res.redirect("/fifa/" + id);
});

// 削除処理
app.post("/fifa/:id/delete", (req, res) => {
  const id = Number(req.params.id);

  fifaTeams = fifaTeams.filter(x => x.id !== id);

  res.redirect("/fifa");
});

// 詳細表示
app.get("/fifa/:id", (req, res) => {
  const id = Number(req.params.id);
  const detail = fifaTeams.find(x => x.id === id);

  if (!detail) {
    return res.redirect("/fifa");
  }

  res.render("fifa_detail", {data: detail});
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
