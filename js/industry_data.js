// 飲食業 デモデータ定義
const IND_LINES    = ["ホール", "キッチン", "バック"];
const IND_PERSONS  = ["田中", "鈴木", "佐藤", "山田", "中村"];
const IND_DEFECTS  = ["料理への異物混入", "温度不良（冷め・生焼け）", "遅延・提供ミス", "アレルギー対応ミス", "接客クレーム"];
const IND_PROCS_QC = ["ホール", "キッチン", "バック", "レジ", "デリバリー"];
const IND_CLIENTS  = ["〇〇食材卸", "△△青果", "□□精肉", "◇◇鮮魚", "★★乳業"];
const IND_PRODUCTS = ["野菜セット", "精肉（牛）", "鮮魚", "調味料", "乳製品"];

const IND_EQ = [
    {name:"フライヤー #1",eqId:"E-001",line:"キッチン",type:"揚げ物機器",d:-3},
    {name:"冷蔵庫 A",eqId:"E-002",line:"キッチン",type:"冷蔵機器",d:2},
    {name:"オーブン #1",eqId:"E-003",line:"キッチン",type:"加熱機器",d:5},
    {name:"食洗機",eqId:"E-004",line:"バック",type:"洗浄機器",d:14},
    {name:"エアコン A",eqId:"E-005",line:"ホール",type:"空調",d:30},
    {name:"冷凍庫 B",eqId:"E-006",line:"バック",type:"冷凍機器",d:-8},
    {name:"コーヒーマシン",eqId:"E-007",line:"ホール",type:"飲料機器",d:20},
    {name:"POSレジ",eqId:"E-008",line:"ホール",type:"レジ機器",d:45},
];
const IND_WORKERS = [
    {name:"田中 太郎",no:"EMP-001",line:"ホール",joined:"2018-04-01",role:"店長"},
    {name:"鈴木 花子",no:"EMP-002",line:"ホール",joined:"2019-07-15",role:""},
    {name:"佐藤 次郎",no:"EMP-003",line:"キッチン",joined:"2020-04-01",role:""},
    {name:"山田 美咲",no:"EMP-004",line:"キッチン",joined:"2021-10-01",role:""},
    {name:"中村 四子",no:"EMP-005",line:"ホール",joined:"2022-04-01",role:""},
    {name:"伊藤 五郎",no:"EMP-006",line:"キッチン",joined:"2022-10-01",role:""},
    {name:"渡辺 六子",no:"EMP-007",line:"ホール",joined:"2023-04-01",role:""},
    {name:"小林 七夫",no:"EMP-008",line:"キッチン",joined:"2023-10-01",role:""},
];
const IND_SKILL_PROCS = [
    {name:"接客・案内",code:"SV-01",category:"ホール"},
    {name:"注文受付",code:"SV-02",category:"ホール"},
    {name:"調理（基本）",code:"KC-01",category:"キッチン"},
    {name:"調理（特殊）",code:"KC-02",category:"キッチン"},
    {name:"盛り付け",code:"KC-03",category:"キッチン"},
    {name:"レジ・会計",code:"CS-01",category:"ホール"},
    {name:"清掃・衛生管理",code:"MG-01",category:"共通"},
];
const IND_SKILL_LEVELS = [[3, 3, 1, 0, 2, 3, 3], [3, 2, 1, 0, 2, 3, 2], [1, 1, 3, 2, 3, 1, 2], [1, 1, 2, 3, 2, 1, 2], [2, 2, 0, 0, 1, 3, 2], [1, 1, 2, 1, 1, 2, 1], [1, 2, 0, 0, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1]];
