import { CaseItem } from "@/const";
import { CadVariant } from "@/components/MaterialCadDiagram";

export type MaterialCategory =
  | "发光字与立体标识"
  | "灯箱与光影系统"
  | "画面材质与表面工艺"
  | "金属结构与展柜工程"
  | "数实融合与智能控制"
  | "国标规范与安全验收"
  | "企业展厅与文化墙"
  | "精神堡垒与景观雕塑";

export type MaterialScenario =
  | "国家级博物馆"
  | "商业门头与品牌"
  | "企业展厅与文化墙"
  | "园区导视与户外"
  | "文旅节庆与快闪";

export type MaterialTag =
  | "20年结构质保"
  | "B1级阻燃"
  | "高显色Ra≥95"
  | "零反光哑光"
  | "防潮抗风"
  | "可快速换画"
  | "交互联动"
  | "环保低VOC"
  | "气密恒湿"
  | "模块化快装";

export type BusinessTier = "基石现金流" | "旗舰利润核" | "未来增长极";
export type RelationKind = "平替降本方案" | "同类工艺优选" | "跨界组合搭配";

export interface MaterialItem {
  sku: string;
  name: string;
  category: MaterialCategory;
  tier: BusinessTier;
  summary: string;
  scenarios: MaterialScenario[];
  tags: MaterialTag[];
  priceRange: string;
  priceMin: number;
  warranty: string;
  warrantyYears: number;
  fireEcoRating: string;
  specLabel: string;
  specs: { label: string; value: string }[];
  pitfallWarning: string;
  image?: string;
  cadVariant: CadVariant;
  related: { sku: string; kind: RelationKind }[];
  matchKeywords: string[];
  matchTechs?: CaseItem["technologies"];
  matchCategories?: CaseItem["category"][];
  xhsTitle: string;
  xhsBody: string;
  xhsTags: string[];
}

export const MATERIAL_CATEGORIES: MaterialCategory[] = [
  "发光字与立体标识",
  "灯箱与光影系统",
  "画面材质与表面工艺",
  "金属结构与展柜工程",
  "数实融合与智能控制",
  "国标规范与安全验收",
  "企业展厅与文化墙",
  "精神堡垒与景观雕塑",
];

export const MATERIAL_SCENARIOS: MaterialScenario[] = [
  "国家级博物馆",
  "商业门头与品牌",
  "企业展厅与文化墙",
  "园区导视与户外",
  "文旅节庆与快闪",
];

export const MATERIAL_TAGS: MaterialTag[] = [
  "20年结构质保",
  "B1级阻燃",
  "高显色Ra≥95",
  "零反光哑光",
  "防潮抗风",
  "可快速换画",
  "交互联动",
  "环保低VOC",
  "气密恒湿",
  "模块化快装",
];

export const MATERIALS_DATA: MaterialItem[] = [
  // ── 01 发光字与立体标识 (3) ──
  {
    sku: "EP-S01",
    name: "高空楼体钢构发光大字",
    category: "发光字与立体标识",
    tier: "基石现金流",
    summary: "镀锌方管抗风骨架与冲孔/外露 LED 组合，专为百米高空地标与银行高校外立面设计。",
    scenarios: ["园区导视与户外", "商业门头与品牌"],
    tags: ["20年结构质保", "防潮抗风"],
    priceRange: "¥1,800 – ¥3,600 / ㎡",
    priceMin: 1800,
    warranty: "20年结构质保",
    warrantyYears: 20,
    fireEcoRating: "GB 50017 / 户外 IP67",
    specLabel: "H≥1.2m · 20Y",
    specs: [
      { label: "骨架体系", value: "国标热镀锌方管满焊 + 双层环氧防腐漆" },
      { label: "面板材质", value: "1.5–2.0mm 铝板/304 不锈钢汽车级氟碳漆" },
      { label: "光源规格", value: "防水 IP67 同批次色温 LED 模组" },
      { label: "抗风荷载", value: "按 GB 50009 留足抗台风结构安全冗余" },
    ],
    pitfallWarning: "高空焊接部位若偷换 201 不锈钢或未做双层防腐底漆，冬夏温差 1–2 年即渗锈开裂；电源仓必须预留可触及检修口，切忌死封在字壳背后。",
    image: "/assets/crafts/craft-signage.webp",
    cadVariant: "signage",
    related: [
      { sku: "EP-S02", kind: "平替降本方案" },
      { sku: "EP-S03", kind: "同类工艺优选" },
      { sku: "EP-T01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["楼体", "高空", "外立面", "银行", "大学", "大字", "标识"],
    matchTechs: ["金属结构"],
    matchCategories: ["标识导视"],
    xhsTitle: "高空楼体大字为什么能签 20 年质保？看这 3 个钢构细节",
    xhsBody: "百米高空招牌风吹日晒，省钱省在看不见的焊点和钢材上最危险。\n东方和平坚持：\n1. 国标热镀锌骨架 + 满焊探伤；\n2. 同批次 LED 模组避免半年花屏；\n3. 20 年结构安全质保写入合同。",
    xhsTags: ["高空楼体字", "标识导视", "钢结构工程", "东方和平"],
  },
  {
    sku: "EP-S02",
    name: "无边字 / 超级字门头标识",
    category: "发光字与立体标识",
    tier: "基石现金流",
    summary: "轻量化铝围边搭配液态亚克力浇注面板，高透光、抗黄变，商业门头与商场中庭主力款。",
    scenarios: ["商业门头与品牌", "企业展厅与文化墙"],
    tags: ["防潮抗风", "可快速换画"],
    priceRange: "¥550 – ¥1,100 / 米",
    priceMin: 550,
    warranty: "5年抗黄/光源3年",
    warrantyYears: 5,
    fireEcoRating: "B1 级阻燃外壳 / IP65",
    specLabel: "THK 50–80mm",
    specs: [
      { label: "围边材质", value: "航空级拉弯铝边带，氟碳烤漆不生锈" },
      { label: "发光面板", value: "进口抗 UV 液态亚克力一体浇注" },
      { label: "发光效果", value: "正面无边框满面发光，均匀度 ≥ 92%" },
      { label: "维护方式", value: "卡扣/底板可拆，支持后期更换灯带" },
    ],
    pitfallWarning: "超过 1.2m 的户外超级字必须增加背面不锈钢加强筋防止热胀冷缩鼓面；低端液态树脂在北方强紫外线下 18 个月内即明显发黄。",
    cadVariant: "signage",
    related: [
      { sku: "EP-S03", kind: "同类工艺优选" },
      { sku: "EP-S01", kind: "跨界组合搭配" },
      { sku: "EP-L01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["门头", "招牌", "发光字", "店铺", "店面", "咖啡", "北平机器"],
    matchCategories: ["标识导视", "空间设计"],
    xhsTitle: "商业门头选无边字、超级字还是树脂字？一篇看懂不踩坑",
    xhsBody: "想兼顾预算和颜值，门头首选超级字/无边字：比传统树脂字耐晒不发黄，比吸塑字更精致现代。记得超过 1.2m 一定要加背面加强筋！",
    xhsTags: ["超级字", "无边字", "门头设计", "东方和平"],
  },
  {
    sku: "EP-S03",
    name: "背发光 304 金属精工字（迷你字同系）",
    category: "发光字与立体标识",
    tier: "旗舰利润核",
    summary: "V 型刨槽折弯 304 不锈钢搭配离墙背晕光效，呈现博物馆前言墙与央企大厅的克制高级感。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙", "商业门头与品牌"],
    tags: ["零反光哑光", "高显色Ra≥95", "防潮抗风"],
    priceRange: "¥850 – ¥1,650 / 米",
    priceMin: 850,
    warranty: "10年金属壳体",
    warrantyYears: 10,
    fireEcoRating: "B1 阻燃 / 零挥发环保",
    specLabel: "304 SS · 3000K",
    specs: [
      { label: "壳体工艺", value: "304 不锈钢拉丝/PVD 钛金/无指纹哑光漆" },
      { label: "背光介质", value: "10–15mm 磨砂高透亚克力散光底板" },
      { label: "安装节点", value: "离墙 15–25mm 隐藏不锈钢螺杆定位" },
      { label: "色温建议", value: "2700K–3500K 暖白光，柔和不刺眼" },
    ],
    pitfallWarning: "安装墙面若为高光镜面石材或玻璃，背光会直接反射出内部 LED 颗粒；务必提前做雾面底衬或加大磨砂亚克力厚度。",
    cadVariant: "signage",
    related: [
      { sku: "EP-S02", kind: "平替降本方案" },
      { sku: "EP-W01", kind: "跨界组合搭配" },
      { sku: "EP-E01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["立体字", "金属", "烤漆", "亚克力", "前言", "logo", "LOGO"],
    matchTechs: ["精细工艺"],
    xhsTitle: "为什么博物馆和央企大厅都爱用“背发光精工字”？",
    xhsBody: "克制的发光比满脸白光高级 10 倍。304 不锈钢 V 型刨槽 + 离墙 2cm 暖白背晕光，配合哑光底板，拍照不刺眼、细节经得起贴脸看。",
    xhsTags: ["背发光字", "形象墙", "精工字", "东方和平"],
  },

  // ── 02 灯箱与光影系统 (3) ──
  {
    sku: "EP-L01",
    name: "无边框软膜天花 / 光墙灯箱",
    category: "灯箱与光影系统",
    tier: "旗舰利润核",
    summary: "广角透镜 LED 矩阵配合阻燃透光 UV 软膜，实现 ≥95% 丝滑匀光率，东方和平王牌亮化系统。",
    scenarios: ["国家级博物馆", "商业门头与品牌", "企业展厅与文化墙"],
    tags: ["B1级阻燃", "高显色Ra≥95", "可快速换画"],
    priceRange: "¥950 – ¥1,900 / ㎡",
    priceMin: 950,
    warranty: "铝型材10年 / 软膜5年",
    warrantyYears: 10,
    fireEcoRating: "B1 级阻燃膜 / Ra≥95",
    specLabel: "UNIFORM ≥ 95%",
    specs: [
      { label: "边框型材", value: "加厚闭口氧化黑铝型材（深 60–150mm）" },
      { label: "光学系统", value: "1:1 灯距比漫反射灯条，无频闪驱动" },
      { label: "画面膜材", value: "B1 级阻燃 UV 软膜，硅胶卡边无缝张拉" },
      { label: "显色指数", value: "Ra ≥ 95，真实还原文物与品牌色彩" },
    ],
    pitfallWarning: "箱体深度低于 6cm 且灯条太稀必然出现“排骨纹”光斑；天花发光膜顶部必须密封防尘防虫，否则半年后会出现清晰虫影。",
    image: "/assets/crafts/craft-lightbox.webp",
    cadVariant: "lightbox",
    related: [
      { sku: "EP-L02", kind: "平替降本方案" },
      { sku: "EP-L03", kind: "同类工艺优选" },
      { sku: "EP-M01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["灯箱", "软膜", "天花", "光墙", "发光", "北平机器", "国博"],
    matchTechs: ["灯箱亮化"],
    xhsTitle: "同样是软膜灯箱，为什么别人家丝滑通透、你的全是“排骨纹”？",
    xhsBody: "关键在于箱体深度与灯距 1:1 匹配、Ra≥95 高显色光源，以及天花顶部密封防虫罩。记住这 3 点，灯箱高级感直接拉满。",
    xhsTags: ["软膜灯箱", "光墙设计", "博物馆灯光", "东方和平"],
  },
  {
    sku: "EP-L02",
    name: "双面卡布 / 超薄快换导视灯箱",
    category: "灯箱与光影系统",
    tier: "基石现金流",
    summary: "铝合金快拆边框支持 3 分钟无工具换画，适用于商业菜单、连锁门店与常换主题展廊。",
    scenarios: ["商业门头与品牌", "文旅节庆与快闪", "园区导视与户外"],
    tags: ["可快速换画", "模块化快装", "B1级阻燃"],
    priceRange: "¥480 – ¥880 / ㎡",
    priceMin: 480,
    warranty: "主体5年 / 光源3年",
    warrantyYears: 5,
    fireEcoRating: "B1 级 UV 布面 / IP54",
    specLabel: "THK 28–60mm",
    specs: [
      { label: "结构形式", value: "单/双面超薄导光板或侧发光铝型材" },
      { label: "换画方式", value: "硅胶条卡槽压入，单人 3 分钟完成更换" },
      { label: "色彩精度", value: "双喷 UV 高密度墨水，亮灯不发白" },
      { label: "安装方式", value: "吊挂 / 贴墙 / 落地立式模块化通用" },
    ],
    pitfallWarning: "双面菜单灯箱若使用普通单喷灯片，亮灯后色彩发灰发浅；务必指定“UV 双喷”并控制硅胶缝合公差 ±2mm 以内。",
    cadVariant: "lightbox",
    related: [
      { sku: "EP-L01", kind: "同类工艺优选" },
      { sku: "EP-S02", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["菜单", "双面", "导视", "灯箱", "机场", "商场", "小红花"],
    matchTechs: ["灯箱亮化"],
    xhsTitle: "连锁门店常换海报？卡布双面灯箱一定要要求“UV双喷”",
    xhsBody: "很多餐饮/零售门店灯箱一开灯颜色发白发灰，其实就是省了双喷墨水钱。铝型材卡布+UV双喷，3 分钟自己就能换画。",
    xhsTags: ["卡布灯箱", "菜单灯箱", "连锁门头", "东方和平"],
  },
  {
    sku: "EP-L03",
    name: "IP67 冷光柔性灯带与 DMX 异形光雕",
    category: "灯箱与光影系统",
    tier: "未来增长极",
    summary: "硅胶挤出一体防水，支持毫米级曲率造型与 DMX 节目编排，赋能暗场展廊与文旅夜游。",
    scenarios: ["文旅节庆与快闪", "国家级博物馆", "商业门头与品牌"],
    tags: ["防潮抗风", "交互联动", "模块化快装"],
    priceRange: "¥180 – ¥420 / 米",
    priceMin: 180,
    warranty: "户外3年 / 室内5年",
    warrantyYears: 5,
    fireEcoRating: "IP67 全灌胶防水 / 阻燃硅胶",
    specLabel: "IP67 · DMX512",
    specs: [
      { label: "防护等级", value: "挤出一体抗 UV 硅胶，户外 IP67" },
      { label: "最小弯曲", value: "R ≥ 30mm 自由勾勒曲线与几何光效" },
      { label: "供电要求", value: "24V 低压安全供电，每 5m 双端补电" },
      { label: "控制协议", value: "支持 DMX512 / SPI 逐点动态追光" },
    ],
    pitfallWarning: "单端供电超过 5 米会出现肉眼可见的末端压降变暗偏黄；隐藏接头必须使用热缩防水端子并做二次打胶密封。",
    cadVariant: "lightbox",
    related: [
      { sku: "EP-P01", kind: "跨界组合搭配" },
      { sku: "EP-L01", kind: "同类工艺优选" },
    ],
    matchKeywords: ["灯带", "冷光", "柔性", "亮化", "夜景", "艺术"],
    matchTechs: ["灯箱亮化", "智能控制"],
    xhsTitle: "氛围感暗场光带怎么做不发暗？记住“5米双端补电”",
    xhsBody: "冷光柔性灯带最容易翻车在末端变暗和防水失效。24V 低压+每 5 米补电+热缩防水端子，亮一整晚稳稳在线。",
    xhsTags: ["冷光灯带", "夜游亮化", "氛围灯光", "东方和平"],
  },

  // ── 03 画面材质与表面工艺 (2) ──
  {
    sku: "EP-M01",
    name: "哑光无缝阻燃墙布系统",
    category: "画面材质与表面工艺",
    tier: "基石现金流",
    summary: "3–5m 超宽幅整墙无接缝铺贴，专业防眩光哑光涂层，射灯斜打零反光、手机直出高清文字。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙"],
    tags: ["B1级阻燃", "零反光哑光", "环保低VOC"],
    priceRange: "¥140 – ¥280 / ㎡",
    priceMin: 140,
    warranty: "室内5–8年不褪色",
    warrantyYears: 8,
    fireEcoRating: "B1 级阻燃 / E0–ENF 环保",
    specLabel: "W 3–5m · MATTE",
    specs: [
      { label: "幅宽规格", value: "最大 5m 宽幅一体输出，彻底告别竖缝" },
      { label: "光学特性", value: "漫反射微纹理哑光表面，防射灯眩光" },
      { label: "油墨环保", value: "水性/环保 UV 墨水，低 VOC 无刺鼻气味" },
      { label: "基层要求", value: "南方潮湿区强制涂刷防潮封闭底漆" },
    ],
    pitfallWarning: "展厅背景墙误用亮光背胶写真会导致射灯下大面积反光、拍照根本看不清字；地下室或南方展厅未做基层防潮封闭半年必鼓包发霉。",
    image: "/assets/crafts/craft-materials.webp",
    cadVariant: "wall",
    related: [
      { sku: "EP-M02", kind: "同类工艺优选" },
      { sku: "EP-E01", kind: "跨界组合搭配" },
      { sku: "EP-L01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["墙", "软装", "展板", "展线", "装饰", "历史", "文化"],
    matchCategories: ["空间设计", "展馆展览"],
    xhsTitle: "展厅背景墙别再反光拍不出字了！无缝哑光墙布是标配",
    xhsBody: "别再用亮面写真贴展厅主墙！换 5 米宽幅 B1 级哑光无缝墙布，射灯斜打零白光，文字清晰又高级。",
    xhsTags: ["无缝墙布", "展厅材质", "防眩光", "东方和平"],
  },
  {
    sku: "EP-M02",
    name: "UV 平板直喷与夹胶地图玻璃",
    category: "画面材质与表面工艺",
    tier: "旗舰利润核",
    summary: "彩白彩浮雕直喷于铝板、超白玻璃或烤漆木作，兼顾耐磨抗刮与博物馆级微距色彩精度。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙", "园区导视与户外"],
    tags: ["高显色Ra≥95", "防潮抗风", "环保低VOC"],
    priceRange: "¥320 – ¥780 / ㎡",
    priceMin: 320,
    warranty: "室内8年 / 户外抗UV 5年",
    warrantyYears: 8,
    fireEcoRating: "ENF 环保墨 / 钢化安全玻璃",
    specLabel: "UV 3D · 1200DPI",
    specs: [
      { label: "打印介质", value: "铝板、亚克力、超白钢化玻璃、阻燃烤漆板" },
      { label: "工艺层次", value: "白墨打底 + 彩色成像 + 局部 UV 光油浮雕" },
      { label: "防护处理", value: "户外配底涂附着力加强 + 抗 UV 罩面清漆" },
      { label: "玻璃节点", value: "背透防撞渐变膜或夹胶双面保护工艺" },
    ],
    pitfallWarning: "玻璃直喷若省去白墨背衬会导致背景透景、文字难读；户外铝板未做底涂处理遇冰雹/刮擦容易整片脱漆起皮。",
    cadVariant: "wall",
    related: [
      { sku: "EP-M01", kind: "平替降本方案" },
      { sku: "EP-V01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["玻璃", "地图", "UV", "贴膜", "烤漆", "亚克力", "江口"],
    matchTechs: ["精细工艺"],
    xhsTitle: "博物馆里超高级的立体地图玻璃怎么做的？彩白彩 UV 直喷",
    xhsBody: "想在玻璃或金属板上做出立体浮雕又耐刮？关键是三道工序：底涂附着力处理 + 彩白彩 UV 直喷 + 局部光油保护。",
    xhsTags: ["UV平板打印", "地图玻璃", "展陈细节", "东方和平"],
  },
  {
    sku: "EP-M03",
    name: "阻燃木作与汽车级烤漆造型台",
    category: "画面材质与表面工艺",
    tier: "旗舰利润核",
    summary: "B1 级阻燃板基层 + 原子灰全找平 + 多道无尘底面烤漆，呈现博物馆序厅与展台雕塑级哑光质感。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙", "商业门头与品牌"],
    tags: ["B1级阻燃", "零反光哑光", "环保低VOC"],
    priceRange: "¥1,100 – ¥2,200 / ㎡",
    priceMin: 1100,
    warranty: "基层结构8年 / 漆面5年",
    warrantyYears: 8,
    fireEcoRating: "B1 级阻燃板 / E0–ENF 环保漆",
    specLabel: "B1 · MATTE LACQUER",
    specs: [
      { label: "基层板材", value: "ENF/E0 级阻燃多层板与欧松板复合防变形" },
      { label: "漆面工艺", value: "2 道底漆 + 2 道面漆无尘烤漆房固化" },
      { label: "接缝收口", value: "3–5mm 工艺暗槽处理，消除热胀裂纹" },
      { label: "触感标准", value: "哑光/半哑光肤感漆，防指纹防眩光" },
    ],
    pitfallWarning: "展台与前台木作若在现场手刷普通乳胶漆或用低端贴皮替代无尘烤漆，射灯一打接缝起鼓、色差与磕碰极明显。",
    cadVariant: "wall",
    related: [
      { sku: "EP-M01", kind: "平替降本方案" },
      { sku: "EP-E01", kind: "跨界组合搭配" },
      { sku: "EP-V01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["烤漆", "木作", "展台", "前台", "底座", "造型", "空间"],
    matchCategories: ["空间设计", "展馆展览"],
    xhsTitle: "同样是异形前台和展台，为什么烤漆款比贴皮款贵一倍却值回票价？",
    xhsBody: "关键在于无尘房 4 道烤漆和 3mm 工艺暗槽：不开裂、无拼接缝、哑光肤感高级，重要接待场合一眼拉开档次。",
    xhsTags: ["烤漆展台", "阻燃木作", "展厅工艺", "东方和平"],
  },

  // ── 04 金属结构与展柜工程 (2) ──
  {
    sku: "EP-V01",
    name: "博物馆级气密恒湿独立展柜",
    category: "金属结构与展柜工程",
    tier: "旗舰利润核",
    summary: "超白低反射夹胶防爆玻璃与硅胶气密微环境槽，守护金银器、书画与青铜珍品百年稳定。",
    scenarios: ["国家级博物馆"],
    tags: ["气密恒湿", "高显色Ra≥95", "B1级阻燃", "环保低VOC"],
    priceRange: "¥18,000 – ¥55,000 / 延米",
    priceMin: 18000,
    warranty: "柜体结构10年 / 气密达标",
    warrantyYears: 10,
    fireEcoRating: "零酸零硫环保 / 低反射玻璃",
    specLabel: "AIRTIGHT · LOW-IRON",
    specs: [
      { label: "玻璃光学", value: "5+5/6+6 超白低反射夹胶玻璃（透光≥97%）" },
      { label: "气密指标", value: "硅胶双道密封槽，日换气率达馆藏标准" },
      { label: "环保控制", value: "内衬织物与胶粘剂通过零挥发 Oddy 检测" },
      { label: "光控照明", value: "隐藏式 Ra≥95 可调角度无紫外冷光导轨" },
    ],
    pitfallWarning: "普通钢化玻璃铁含量高边缘发绿且反光像照镜子，观众拍照全是自己倒影；柜内使用劣质胶水和板材会持续释放酸性气体腐蚀文物。",
    image: "/assets/crafts/craft-structure.webp",
    cadVariant: "vitrine",
    related: [
      { sku: "EP-V02", kind: "跨界组合搭配" },
      { sku: "EP-C01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["展柜", "博物馆", "江口", "随州", "青铜", "文物", "金银", "国博"],
    matchTechs: ["精细工艺", "金属结构"],
    matchCategories: ["展馆展览"],
    xhsTitle: "为什么国家级博物馆展柜拍文物几乎“看不见玻璃”？",
    xhsBody: "关键在于 4 件事：超白低反射夹胶玻璃、双道硅胶气密微环境、零酸零硫环保内衬，以及隐藏式 Ra≥95 无紫外冷光。",
    xhsTags: ["博物馆展柜", "气密展柜", "低反射玻璃", "东方和平"],
  },
  {
    sku: "EP-V02",
    name: "异形承重钢结构与工厂 1:1 预拼",
    category: "金属结构与展柜工程",
    tier: "旗舰利润核",
    summary: "激光数控下料、V 型刨槽折弯与工厂 1:1 放样预拼装，把复杂建筑曲线毫米级还原到现场。",
    scenarios: ["国家级博物馆", "园区导视与户外", "商业门头与品牌", "文旅节庆与快闪"],
    tags: ["20年结构质保", "防潮抗风", "B1级阻燃"],
    priceRange: "¥1,600 – ¥4,200 / ㎡",
    priceMin: 1600,
    warranty: "20年结构质保",
    warrantyYears: 20,
    fireEcoRating: "GB 50009 / GB 50017",
    specLabel: "TOLERANCE ±1mm",
    specs: [
      { label: "加工精度", value: "激光切割 + 数控弯管，工厂 1:1 预拼验收" },
      { label: "焊缝标准", value: "二保/氩弧满焊打磨，重要节点探伤检验" },
      { label: "防腐涂装", value: "热镀锌 + 环氧富锌底漆 + 氟碳面漆" },
      { label: "质保承诺", value: "承重主体与锚固节点写入合同 20 年质保" },
    ],
    pitfallWarning: "异形钢构不做工厂预拼装直接拉去现场，一旦接口偏差切改补焊会彻底破坏防锈层，埋下锈蚀与安全隐患。",
    cadVariant: "vitrine",
    related: [
      { sku: "EP-T01", kind: "同类工艺优选" },
      { sku: "EP-S01", kind: "同类工艺优选" },
    ],
    matchKeywords: ["钢结构", "异形", "搭建", "舞台", "穹顶", "安装", "防潮"],
    matchTechs: ["金属结构"],
    matchCategories: ["活动搭建", "展馆展览"],
    xhsTitle: "设计图画一根曲线只要 1 秒，落地靠的是工厂 1:1 预拼",
    xhsBody: "想得到做不出，大多是省了预拼装这道笨功夫。东方和平所有异形钢构一律出厂前试拼，现场吊装严丝合缝，质保 20 年。",
    xhsTags: ["异形钢结构", "工程落地", "展陈施工", "东方和平"],
  },

  // ── 05 数实融合与智能控制 (3) ──
  {
    sku: "EP-P01",
    name: "交互式全景声 LED 穹顶剧场系统",
    category: "数实融合与智能控制",
    tier: "未来增长极",
    summary: "小间距柔性 LED 曲面穹顶 + 透声声学结构 + 多通道空间音场，打造三星堆级沉浸体验核心。",
    scenarios: ["国家级博物馆", "文旅节庆与快闪"],
    tags: ["交互联动", "高显色Ra≥95", "B1级阻燃"],
    priceRange: "¥16,000 – ¥38,000 / ㎡",
    priceMin: 16000,
    warranty: "硬件3年 / 系统联调保障",
    warrantyYears: 3,
    fireEcoRating: "B1 级阻燃透声 / 同步 <16ms",
    specLabel: "360° LED DOME",
    specs: [
      { label: "曲面屏体", value: "P1.5–P2.5 小间距柔性模组，逐点亮度校正" },
      { label: "声学处理", value: "隐藏透声孔铝板 + 多通道全景声定位" },
      { label: "散热架构", value: "恒温静音新风排热与前维护快拆通道" },
      { label: "联动协议", value: "画面/灯光/传感/音响毫秒级帧同步" },
    ],
    pitfallWarning: "纯软件团队常忽略封闭穹顶的散热堆积与混响回声，导致开业不久出现死灯或语音听不清；必须声学与结构同步深化。",
    image: "/assets/crafts/craft-phygital.webp",
    cadVariant: "phygital",
    related: [
      { sku: "EP-P02", kind: "同类工艺优选" },
      { sku: "EP-P03", kind: "跨界组合搭配" },
      { sku: "EP-V02", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["三星堆", "穹顶", "剧场", "全景", "沉浸", "数字艺术", "天地回响"],
    matchTechs: ["数实融合", "智能控制"],
    matchCategories: ["展馆展览"],
    xhsTitle: "全国首创三星堆全景声 LED 穹顶背后，物理工程有多硬核？",
    xhsBody: "沉浸剧场不止靠片源炫酷，更考验柔性 LED 曲率拼接、封闭穹顶静音排热与全景声场消除回声。软硬一体才是 Phygital。",
    xhsTags: ["三星堆", "LED穹顶", "数实融合", "Phygital"],
  },
  {
    sku: "EP-P02",
    name: "互动传感与自研主控联动矩阵",
    category: "数实融合与智能控制",
    tier: "未来增长极",
    summary: "红外/毫米波雷达/触控与定制 PCB 主控板联动，支持火炬矩阵、灯光追随与高频观众耐久测试。",
    scenarios: ["国家级博物馆", "文旅节庆与快闪", "企业展厅与文化墙"],
    tags: ["交互联动", "模块化快装"],
    priceRange: "¥8,500 – ¥45,000 / 组",
    priceMin: 8500,
    warranty: "控制板3年 / 远程运维支持",
    warrantyYears: 3,
    fireEcoRating: "24V 安全低压 / CE 级元器件",
    specLabel: "SENSOR MATRIX",
    specs: [
      { label: "感知方式", value: "毫米波雷达 / 红外 / 电容触控 / 语音触发" },
      { label: "核心控制", value: "工业级定制 PCB 主控板（24V 隔离供电）" },
      { label: "耐久测试", value: "按日均 2,000+ 人次高频触发连续压测" },
      { label: "抗干扰性", value: "滤除环境强弱光干扰与多人并发误触" },
    ],
    pitfallWarning: "展厅互动装置若直接用民用开发板拼凑，连开 3 个月极易死机失灵；必须采用隔离工业供电与模块化快换板卡。",
    cadVariant: "phygital",
    related: [
      { sku: "EP-P01", kind: "同类工艺优选" },
      { sku: "EP-P03", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["互动", "火炬", "装置", "传感器", "多媒体", "智能"],
    matchTechs: ["数实融合", "智能控制"],
    xhsTitle: "展厅交互装置开业 3 个月就“维护中”？核心差在主控与压测",
    xhsBody: "别拿演示样机当长期展品！工业级 24V 定制主控板 + 每天 2000+ 人次触发压测 + 前置检修门，才能稳稳跑好几年。",
    xhsTags: ["互动装置", "主控板", "智能展厅", "东方和平"],
  },
  {
    sku: "EP-P03",
    name: "展厅一键式智能中控与应急双保险",
    category: "数实融合与智能控制",
    tier: "基石现金流",
    summary: "平板端一键控制全馆灯光、大屏、音响与投影开关机，同时保留物理应急总闸确保 100% 可用。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙"],
    tags: ["交互联动", "模块化快装"],
    priceRange: "¥15,000 – ¥60,000 / 套",
    priceMin: 15000,
    warranty: "软件终身维护 / 硬件3年",
    warrantyYears: 3,
    fireEcoRating: "强弱电分管 / 应急物理旁路",
    specLabel: "ONE-TOUCH CTRL",
    specs: [
      { label: "控制范围", value: "照明分区、LED 屏、投影、音频、空调联动" },
      { label: "操作界面", value: "定制平板/中控台，新手 5 分钟上手" },
      { label: "冗余保障", value: "强电手动应急旁路，断网照常开闭馆" },
      { label: "节能调度", value: "支持定时分场次自动休眠与远程监测" },
    ],
    pitfallWarning: "无物理应急旁路的纯网络中控一旦路由或交换机死机，整个展厅将无法开灯开屏，重大接待前风险极高。",
    cadVariant: "phygital",
    related: [
      { sku: "EP-P02", kind: "跨界组合搭配" },
      { sku: "EP-E01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["中控", "智能", "控制", "投影", "系统工程", "随州"],
    matchTechs: ["智能控制"],
    xhsTitle: "开闭馆还要满馆跑半小时？一套带应急闸的智能中控全搞定",
    xhsBody: "真正靠谱的展厅中控不是越花哨越好，而是：平板一键开闭馆 + 强电物理应急总闸双保险，重要接待零掉链子。",
    xhsTags: ["展厅中控", "智慧展馆", "系统集成", "东方和平"],
  },

  // ── 06 国标规范与安全验收 (2) ──
  {
    sku: "EP-C01",
    name: "B1 级阻燃与消防报馆全套资料包",
    category: "国标规范与安全验收",
    tier: "基石现金流",
    summary: "按 GB 50016 与 GB 20286 提供权威阻燃检测报告、环保认证及强弱电金属穿管规范。",
    scenarios: ["国家级博物馆", "企业展厅与文化墙", "商业门头与品牌", "文旅节庆与快闪"],
    tags: ["B1级阻燃", "环保低VOC"],
    priceRange: "工程标准内置（可溯源）",
    priceMin: 0,
    warranty: "全生命周期合规档案",
    warrantyYears: 20,
    fireEcoRating: "GB 50016 / GB 20286 / GB 18580",
    specLabel: "FIRE GRADE B1",
    specs: [
      { label: "板材阻燃", value: "阻燃胶合板、密度板均达 B1 级及以上" },
      { label: "织物膜材", value: "墙布、软膜与展柜衬布配阻燃检测单" },
      { label: "电气规范", value: "强弱电分管、阻燃线缆与漏电保护" },
      { label: "溯源档案", value: "隐蔽工程焊点与布线影像完整归档" },
    ],
    pitfallWarning: "很多低价施工方进场前不核对报馆红线，临近开幕消防验收卡壳，连夜拆改费用远超当初省下的材料钱。",
    image: "/assets/crafts/craft-standards.webp",
    cadVariant: "standard",
    related: [
      { sku: "EP-C02", kind: "同类工艺优选" },
      { sku: "EP-V01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["国家", "政府", "红十字", "总工会", "检察", "党", "成就展", "纪念馆"],
    matchCategories: ["展馆展览"],
    xhsTitle: "干过 50+ 国家级项目才懂：甲方最怕的不是贵，是消防验收过不了",
    xhsBody: "开工前备齐 3 份文件少熬十个夜：B1 阻燃检测报告、ENF/E0 环保证明、隐蔽工程布线与焊点影像。",
    xhsTags: ["消防验收", "展陈标准", "B1阻燃", "东方和平"],
  },
  {
    sku: "EP-C02",
    name: "无障碍导视与户外抗风荷载规范",
    category: "国标规范与安全验收",
    tier: "基石现金流",
    summary: "遵循 GB/T 10001 公共图形符号与 GB 50763 无障碍标准，确保市政、高校与医院一次过审。",
    scenarios: ["园区导视与户外", "国家级博物馆", "企业展厅与文化墙"],
    tags: ["20年结构质保", "防潮抗风"],
    priceRange: "工程标准内置（附计算书）",
    priceMin: 0,
    warranty: "20年结构合规质保",
    warrantyYears: 20,
    fireEcoRating: "GB/T 10001 / GB 50763 / GB 50009",
    specLabel: "ACCESSIBLE · SAFE",
    specs: [
      { label: "无障碍设计", value: "盲文触觉点、轮椅可及视距与安装高度" },
      { label: "视距字号", value: "根据通行速度与光照做现场放线模拟" },
      { label: "荷载计算", value: "高空与大型立柱提供结构抗风说明" },
      { label: "高空资质", value: "持证高空作业人员与标准防护流程" },
    ],
    pitfallWarning: "医院、市政与园区导视常因缺少盲文触觉点或安装高度遮挡转角视线导致竣工验收返工。",
    cadVariant: "standard",
    related: [
      { sku: "EP-C01", kind: "同类工艺优选" },
      { sku: "EP-T01", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["导向", "导视", "无障碍", "医院", "学校", "园区", "城市管理"],
    matchCategories: ["标识导视"],
    xhsTitle: "园区和市政导视一次过审，必须检查这 3 条国标细节",
    xhsBody: "公共图形符号对照 GB/T 10001、无障碍盲文高度符合 GB 50763、现场放线核查视线盲区。",
    xhsTags: ["导视规范", "无障碍设计", "园区标识", "东方和平"],
  },

  // ── 07 企业展厅与文化墙 (2) ──
  {
    sku: "EP-E01",
    name: "模块化磁吸企业文化墙 / 历程墙",
    category: "企业展厅与文化墙",
    tier: "基石现金流",
    summary: "哑光烤漆底板 + 金属立体时间轴 + 可替换磁吸荣誉框，未来 3–5 年新增奖项无需整墙拆改。",
    scenarios: ["企业展厅与文化墙", "商业门头与品牌"],
    tags: ["B1级阻燃", "零反光哑光", "环保低VOC", "模块化快装"],
    priceRange: "¥1,200 – ¥2,400 / ㎡",
    priceMin: 1200,
    warranty: "基层结构10年",
    warrantyYears: 10,
    fireEcoRating: "B1 级阻燃板 / E0 环保漆",
    specLabel: "MODULAR · MAGNETIC",
    specs: [
      { label: "基层底板", value: "B1 阻燃板找平 + 哑光烤漆或微水泥质感" },
      { label: "可更新槽", value: "磁吸荣誉牌/滑轨年份卡，零损伤更新" },
      { label: "层次构图", value: "留白 ≥ 35%，核心金句大字突出层级" },
      { label: "独立布光", value: "配轨道洗墙射灯 Ra≥90，避免顶灯偏色" },
    ],
    pitfallWarning: "把文化墙文字挤满像“PPT 贴墙”员工根本不会看；把荣誉奖项全做死在亚克力背板上，半年后公司拿新奖只能重做整墙。",
    image: "/assets/cases/111/1.webp",
    cadVariant: "showroom",
    related: [
      { sku: "EP-E02", kind: "同类工艺优选" },
      { sku: "EP-M01", kind: "平替降本方案" },
      { sku: "EP-S03", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["文化", "展厅", "墙", "企业", "历程", "荣誉", "科学院", "红十字"],
    matchCategories: ["空间设计", "展馆展览"],
    xhsTitle: "别把文化墙做成“PPT 贴墙”！4 个留白排版让客户停下来看",
    xhsBody: "高级企业文化墙只看 4 件事：留白 ≥ 35%、荣誉框做磁吸可更新、用哑光底板配金属精工字、一定要加独立洗墙射灯！",
    xhsTags: ["企业文化墙", "品牌展厅", "办公空间", "东方和平"],
  },
  {
    sku: "EP-E02",
    name: "中小型品牌展厅交钥匙全案",
    category: "企业展厅与文化墙",
    tier: "旗舰利润核",
    summary: "涵盖动线策划、定制展柜、无反光画面、智能中控与专属项目经理 1 对 1 交付。",
    scenarios: ["企业展厅与文化墙", "国家级博物馆"],
    tags: ["B1级阻燃", "高显色Ra≥95", "零反光哑光", "交互联动", "环保低VOC"],
    priceRange: "¥3,800 – ¥7,500 / ㎡",
    priceMin: 3800,
    warranty: "主体10年 / 钢构20年",
    warrantyYears: 10,
    fireEcoRating: "B1 级阻燃 / ENF 低醛",
    specLabel: "TURNKEY SHOWROOM",
    specs: [
      { label: "策划动线", value: "围绕核心讲解停留点与转化节奏规划" },
      { label: "灯光照明", value: "重点展项聚光 + 氛围洗墙双层照明" },
      { label: "多媒体口", value: "预留电源、网线、散热风道与检修口" },
      { label: "交付模式", value: "专属项目经理直连创始人，零多方扯皮" },
    ],
    pitfallWarning: "先定炫酷大屏预算再补实体空间动线，容易导致参观路径拥堵、讲解员无处落脚，投入高却转化差。",
    cadVariant: "showroom",
    related: [
      { sku: "EP-E01", kind: "平替降本方案" },
      { sku: "EP-P03", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["企业展厅", "空间设计", "成就", "中心", "品牌"],
    matchCategories: ["空间设计", "综合服务"],
    xhsTitle: "企业展厅别急着堆大屏！先锁参观动线和 3 个停留记忆点",
    xhsBody: "好展厅是能帮销售讲故事的空间。先定 3 个客户必须拍照和停留的节点，再配照明和智能中控，预算省 30% 效果更好。",
    xhsTags: ["企业展厅", "展厅设计", "交钥匙工程", "东方和平"],
  },

  // ── 08 精神堡垒与景观雕塑 (2) ──
  {
    sku: "EP-T01",
    name: "园区地标级精神堡垒（4–18m）",
    category: "精神堡垒与景观雕塑",
    tier: "旗舰利润核",
    summary: "深坑混凝土预埋地笼与氟碳烤漆/不锈钢外皮，白天是形象地标、夜晚是内透光视觉灯塔。",
    scenarios: ["园区导视与户外", "商业门头与品牌", "文旅节庆与快闪"],
    tags: ["20年结构质保", "防潮抗风"],
    priceRange: "¥3,200 – ¥7,800 / 延米高",
    priceMin: 3200,
    warranty: "20年结构质保",
    warrantyYears: 20,
    fireEcoRating: "GB 50009 抗风 / 避雷接地",
    specLabel: "H 4–18m · 20Y",
    specs: [
      { label: "基础工程", value: "钢筋笼深坑预埋 + 高标号混凝土抗倾覆" },
      { label: "外皮工艺", value: "2.5–3mm 氟碳铝板/304 不锈钢刨槽折弯" },
      { label: "夜间亮化", value: "内透发光字或洗墙灯，防眩光导水槽" },
      { label: "安全配置", value: "顶部避雷接地，内部检修爬梯与防水门" },
    ],
    pitfallWarning: "精神堡垒最容易被偷工减料的是“看不见的地下地笼深度与混凝土标号”；普通油漆替代氟碳漆 2 年即粉化褪色。",
    image: "/assets/cases/110/1.webp",
    cadVariant: "totem",
    related: [
      { sku: "EP-T02", kind: "同类工艺优选" },
      { sku: "EP-S01", kind: "跨界组合搭配" },
      { sku: "EP-V02", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["雕塑", "装置", "工业星火", "双奥", "火炬", "地标", "精神"],
    matchTechs: ["金属结构"],
    matchCategories: ["标识导视", "展馆展览"],
    xhsTitle: "做一座 10 米高的精神堡垒，真正值钱的是“看不见的地下”",
    xhsBody: "别只比外观高低！精神堡垒的核心底线是：深坑预埋地笼与抗倾覆计算、氟碳烤漆/304 不锈钢外皮、以及提前设计的夜景内透光。",
    xhsTags: ["精神堡垒", "园区导视", "地标雕塑", "东方和平"],
  },
  {
    sku: "EP-T02",
    name: "主题金属雕塑 / 耐候钢景观小品与 IP 打卡",
    category: "精神堡垒与景观雕塑",
    tier: "未来增长极",
    summary: "304/316 镜面抛光不锈钢、耐候钢（红锈板）与模块化声光电打卡构筑物，点燃文旅与园区流量。",
    scenarios: ["文旅节庆与快闪", "园区导视与户外", "商业门头与品牌"],
    tags: ["20年结构质保", "防潮抗风", "模块化快装", "交互联动"],
    priceRange: "¥15,000 – ¥120,000 / 组",
    priceMin: 15000,
    warranty: "金属主体20年 / 漆面5年",
    warrantyYears: 20,
    fireEcoRating: "户外耐候防腐 / 圆滑安全倒角",
    specLabel: "SCULPTURE · IP",
    specs: [
      { label: "常用材质", value: "304/316 镜面不锈钢、耐候红锈钢、玻璃钢" },
      { label: "打磨标准", value: "镜面焊缝无波纹水影级精抛，耐候钢固锈" },
      { label: "人性安全", value: "触及边缘全倒角，户外踏面防滑排水" },
      { label: "夜景赋能", value: "隐藏式 IP67 景观洗墙灯与互动灯效可选" },
    ],
    pitfallWarning: "镜面不锈钢若焊缝抛光不到位会明显“起浪变形”；户外活动快闪 IP 装置若忽视配重防风计算，大风天气极其危险。",
    cadVariant: "totem",
    related: [
      { sku: "EP-T01", kind: "同类工艺优选" },
      { sku: "EP-L03", kind: "跨界组合搭配" },
    ],
    matchKeywords: ["雕塑", "装置", "鸟巢", "马拉松", "快闪", "艺术", "星火", "尤伦斯"],
    matchCategories: ["活动搭建", "展馆展览"],
    xhsTitle: "耐候钢红锈板和镜面不锈钢雕塑，不同场地怎么选最出片？",
    xhsBody: "工业遗存、文创园和酒厂文旅选耐候钢（越久越高级）；现代科创与博物馆大厅选 304 镜面不锈钢。记得一定提前设计夜景洗墙灯！",
    xhsTags: ["景观雕塑", "景观小品", "打卡装置", "东方和平"],
  },
];

export function matchCasesForMaterial(
  item: MaterialItem,
  allCases: CaseItem[],
  limit = 4
): CaseItem[] {
  const scored = allCases.map((c) => {
    let score = 0;
    const text = `${c.title} ${c.description} ${c.tags.join(" ")}`.toLowerCase();
    for (const kw of item.matchKeywords) {
      if (text.includes(kw.toLowerCase())) score += 2;
    }
    if (item.matchTechs) {
      for (const t of item.matchTechs) {
        if (c.technologies.includes(t)) score += 3;
      }
    }
    if (item.matchCategories?.includes(c.category)) score += 1;
    if (c.isFeatured) score += 2;
    return { c, score };
  });

  return scored
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.c);
}

export function getSimilarMaterials(item: MaterialItem): { material: MaterialItem; kind: RelationKind }[] {
  return item.related
    .map((r) => {
      const mat = MATERIALS_DATA.find((m) => m.sku === r.sku);
      return mat ? { material: mat, kind: r.kind } : null;
    })
    .filter((x): x is { material: MaterialItem; kind: RelationKind } => x !== null);
}
