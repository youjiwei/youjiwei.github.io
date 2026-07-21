// 东方和平案例展示网站 数据常量 (由 all_cases_enhanced_updated.json 自动生成)

export interface CaseItem {
  id: string;
  title: string;
  category: "博物馆" | "纪念馆" | "专题展馆" | "主题展览" | "沉浸式体验" | "企业展厅" | "商业空间" | "活动搭建" | "标识导视" | "装饰软装" | "综合服务";
  year: string;
  province: string;
  description: string;
  tags: string[];
  technologies: ("数实融合" | "金属结构" | "灯箱亮化" | "智能控制" | "精细工艺")[];
  image: string;
  images?: string[];
  isFeatured?: boolean;
  details?: string[];
  imageAlt?: string;     // 主图语义化 Alt 描述
  imageAlts?: string[];   // 多图幻灯片中每张图片的语义化 Alt 描述
}

export const FEATURED_CASES: CaseItem[] = [
  {
    "id": "135",
    "title": "三星堆“天地回响”全景音画数字艺术剧场",
    "category": "沉浸式体验",
    "year": "2025年",
    "province": "四川",
    "description": "“天地回响——三星堆全景音画数字艺术剧场”于2025年10月在三星堆博物馆正式运行，是全国首创的“交互式全景声LED穹顶”沉浸体验空间。项目依托三星堆博物馆古蜀文明资源，以数字影像、空间声场和互动机制为核心，将传统文物展示从“静态观看”延展为“沉浸体验”。东方和平承担全部物理空间工艺落地，包括超大尺度LED穹顶结构制作、精密声学材料安装及数实融合控制系统集成，实现了古蜀文明的当代数字化演绎。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8614dd42_9ec6ca71.jpg",
    "images": ["/manus-storage/image_1_8614dd42_9ec6ca71.jpg", "/manus-storage/image_2_7873f757_94fc19fa.jpg", "/manus-storage/image_3_4843648c_694c0af8.jpg", "/manus-storage/image_4_739c78c5_0a76a13f.jpg", "/manus-storage/image_5_97b93d7f_7e22f828.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "134",
    "title": "江口沉银博物馆",
    "category": "博物馆",
    "year": "2025年",
    "province": "四川",
    "description": "江口沉银博物馆坐落于四川眉山彭山，紧邻2017年度全国十大考古新发现之一的江口古战场遗址。作为全国唯一的金银器主题博物馆，建筑面积3.63万平方米，展陈面积约7800平方米，展出7000余件明代中晚期金银器、金银货币等珍贵文物。东方和平负责核心展陈区的精密金属展柜制作与安装，以气密展柜技术保障文物安全，同时完成LED亮化系统与数字多媒体装置的一体化落地交付。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_041040a3_43d2e835.jpg",
    "images": ["/manus-storage/image_1_041040a3_43d2e835.jpg", "/manus-storage/image_2_728d9c17_9f7681e9.jpg", "/manus-storage/image_3_fcf7c088_1df7958e.jpg", "/manus-storage/image_4_c812069e_cf4ad3fb.jpg", "/manus-storage/image_5_4c2ac6cf_f115c881.jpg", "/manus-storage/image_6_e66d12ed_7f8083ee.jpg", "/manus-storage/image_7_0a79e26f_fc9e44a3.jpg", "/manus-storage/image_8_47820422_350ec64e.jpg", "/manus-storage/image_9_5775c86d_caf7022f.jpg", "/manus-storage/image_10_2e08afb5_e8aeee55.jpg", "/manus-storage/image_11_d08e05ee_45a86a7b.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "133",
    "title": "随州市博物馆",
    "category": "博物馆",
    "year": "2025年",
    "province": "湖北",
    "description": "随州市博物馆是国家一级博物馆，毗邻擂鼓墩古墓群，建筑面积20400平方米，馆藏万余件珍贵文物，尤以商周青铜器闻名，被誉为\"青铜器王国\"。展览以\"汉东大国\"为主题，通过\"炎帝神农故里\"、\"曾侯乙墓\"等七大常设展，系统呈现曾国七百年兴衰史。东方和平承接全馆展陈工艺执行，包括大型青铜器复制品的金属结构制作、展馆灯箱亮化系统及智能控制系统集成，以精细工艺还原礼乐文明的宏大叙事。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8a2eed42_2ab3778e.jpg",
    "images": ["/manus-storage/image_1_8a2eed42_2ab3778e.jpg", "/manus-storage/image_2_778d5afe_db9bda57.jpg", "/manus-storage/image_3_288b6b79_ecd8b6ab.jpg", "/manus-storage/image_4_84324446_98b71500.jpg", "/manus-storage/image_5_987c74b7_f5a9bf13.jpg", "/manus-storage/image_6_68100a27_88ce5175.jpg", "/manus-storage/image_7_99ec6cfa_f62521a8.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "113",
    "title": "山东博物馆—大道之行 山东近现代历史文化展",
    "category": "博物馆",
    "year": "2024年",
    "province": "北京",
    "description": "山东博物馆基本陈列“大道之行，此次历史文化展览中我方承担制作了亚克力烤漆立体字，及亚克力装置品。",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_05fc0fed_510ab33c.jpg",
    "images": ["/manus-storage/image_1_05fc0fed_510ab33c.jpg", "/manus-storage/image_2_e6772b10_5269a402.jpg", "/manus-storage/image_3_e3f5f442_3e674967.jpg", "/manus-storage/image_4_5e0a144a_b3729d80.jpg", "/manus-storage/image_5_41a17473_df04feae.jpg", "/manus-storage/image_6_40858f0b_7881f316.jpg", "/manus-storage/image_7_adf7f3ea_7595325b.jpg", "/manus-storage/image_8_a4957115_a2b30393.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "111",
    "title": "中国科学院建院70周年",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "中国科学院建院70周年展览，我公司负责制作了展厅上墙内容UV，动态发光logo，立体字等。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_e9b3d3d8_205af2cb.jpg",
    "images": ["/manus-storage/image_1_e9b3d3d8_205af2cb.jpg", "/manus-storage/image_2_d1e0c6b2_04729102.jpg", "/manus-storage/image_3_231ef95c_cffaaee2.jpg", "/manus-storage/image_4_940c0405_49352692.jpg", "/manus-storage/image_5_5d7b839e_2b02af07.jpg", "/manus-storage/image_6_2c735c8c_118150a8.jpg", "/manus-storage/image_7_687825f6_735a5dc6.jpg", "/manus-storage/image_8_56d69d5f_949398aa.jpg", "/manus-storage/image_9_5f8331f5_c418c1ce.jpg", "/manus-storage/image_10_e4d8f434_215a59d7.jpg", "/manus-storage/image_11_4ae74665_ba212337.jpg", "/manus-storage/image_12_5acb4f03_157f30a2.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "112",
    "title": "圆梦双奥 共创未来—北京奥运博物馆 焕新亮相",
    "category": "博物馆",
    "year": "2023年",
    "province": "北京",
    "description": "北京奥运博物馆于2024年2月3日焕新亮相，以\"圆梦双奥 共创未来\"为主题，全面展示北京作为全球首个\"双奥之城\"的独特魅力。改造后展陈面积达8604平方米，汇集1300余件珍贵展品及大量多媒体内容，通过大型场景复原、多媒体沙盘、互动装置与实物展示相结合的创新形式呈现。东方和平负责核心展区的金属结构制作、大型场景复原装置及LED亮化系统，以20年结构安全质保标准确保展陈物理空间的长效稳定运营。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_907dfd92_ecf56a85.jpg",
    "images": ["/manus-storage/image_1_907dfd92_ecf56a85.jpg", "/manus-storage/image_2_97a179fb_2b7f2c65.jpg", "/manus-storage/image_3_9b9b48e8_5bbfe917.jpg", "/manus-storage/image_4_74a4da42_bf39882b.jpg", "/manus-storage/image_5_8ea36568_5aad6981.jpg", "/manus-storage/image_6_d8ac73be_2c44be45.jpg", "/manus-storage/image_7_950e1792_01ddbb84.jpg", "/manus-storage/image_8_3fd5a0af_499ae52f.jpg", "/manus-storage/image_9_284d2146_986b495b.jpg", "/manus-storage/image_10_5fdfefcb_05a2988b.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "128",
    "title": "中国共产党历史展览馆",
    "category": "主题展览",
    "year": "2021年",
    "province": "北京",
    "description": "中国共产党历史展览馆于2021年6月18日在中国共产党百年华诞之际正式开馆，总建筑面积达14.7万平方米，是国家重大历史文化工程。展览以\"不忘初心、牢记使命\"为主题，通过2600余幅图片、3500余件文物，全景式展现中国共产党百年波澜壮阔的历史。东方和平承接展馆核心区域的精密标识导视系统、大型金属结构展示装置及LED亮化工程，以国家级交付标准完成全部物理空间工艺落地。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8325fd8b_177453d8.jpg",
    "images": ["/manus-storage/image_1_8325fd8b_177453d8.jpg", "/manus-storage/image_2_f49c90b1_fde1269c.jpg", "/manus-storage/image_3_59ac6f8e_823d405f.jpg", "/manus-storage/image_4_2b7719b5_e93d3c98.jpg", "/manus-storage/image_5_b9215bf7_e88a5b34.jpg", "/manus-storage/image_6_17c8dbfa_df1514e4.jpg", "/manus-storage/image_7_f387e5ca_040809cd.jpg", "/manus-storage/image_8_51db0e03_bbf57d79.jpg", "/manus-storage/image_9_12efbfac_a959cdaa.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "116",
    "title": "北京大兴国际机场全国爱国主义教育示范基地基本陈列展览",
    "category": "主题展览",
    "year": "2019年",
    "province": "北京",
    "description": "\"凤凰展翅 逐梦蓝天\"爱国主义教育示范基地展览于2019年启动，是中国民航系统首家全国爱国主义教育示范基地，整体占地1260平方米。展览分为序厅、正厅和尾厅，通过图片、实物、模型、动态沙盘、沉浸式影像等多种形式，展示我国重大基础设施建设成就与民航事业发展历程。东方和平承担全部展陈工艺执行，包括精密标识系统、大型模型展示结构及多媒体装置集成，以高标准完成机场爱国主义教育空间的全面落地。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_47990e6d_1f1c2f1d.jpg",
    "images": ["/manus-storage/image_1_47990e6d_1f1c2f1d.jpg", "/manus-storage/image_2_e6003c21_51aeb42c.jpg", "/manus-storage/image_3_04638f97_c463ecce.jpg", "/manus-storage/image_4_c3dbf130_25206862.jpg", "/manus-storage/image_5_5b2fd9ad_ccfe146b.jpg", "/manus-storage/image_6_389acd78_ae5d7b00.jpg", "/manus-storage/image_7_825b9bf4_559ac211.jpg", "/manus-storage/image_8_cbf94978_4435ecb5.jpg", "/manus-storage/image_9_3ec6bb96_d8722cca.jpg", "/manus-storage/image_10_6b13bd3b_dc1a9a44.jpg", "/manus-storage/image_11_22d7a0a0_23cbd3c9.jpg", "/manus-storage/image_12_6d698621_e580886e.jpg", "/manus-storage/image_13_b49ef327_d485225c.jpg", "/manus-storage/image_14_0b8f82d3_e4af5383.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "129",
    "title": "中国国家博物馆—复兴之路",
    "category": "主题展览",
    "year": "2011年（改陈开放）",
    "province": "北京",
    "description": "\"复兴之路\"展览系中国国家博物馆核心常设展览，系统回顾自1840年鸦片战争以来中华民族为实现伟大复兴所经历的波澜壮阔历程。展览通过1200余件（套）珍贵文物和文献资料，结合先进3D建模技术和多媒体展示手段，生动再现从民族危亡到新时代的光辉篇章。东方和平承接国家博物馆展陈核心区域的精密金属展示结构、大型场景复原装置及LED亮化系统，以国家最高标准完成物理空间工艺落地，是公司发展史上的重要里程碑项目。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_1de8a5f1_3e8f928a.jpg",
    "images": ["/manus-storage/image_1_1de8a5f1_3e8f928a.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_e62005db_7eb784c5.jpg", "/manus-storage/image_4_2c9be866_b98c0142.jpg", "/manus-storage/image_5_a636c418_eb680743.jpg", "/manus-storage/image_6_ca226b3d_2feb0dbc.jpg", "/manus-storage/image_7_49ef498d_855d78b1.jpg", "/manus-storage/image_8_f8b1f63a_33270d83.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  }
];

export const generateAllCases = (): CaseItem[] => {
  const cases: CaseItem[] = [
  {
    "id": "135",
    "title": "三星堆“天地回响”全景音画数字艺术剧场",
    "category": "沉浸式体验",
    "year": "2025年",
    "province": "四川",
    "description": "“天地回响——三星堆全景音画数字艺术剧场”于 2025 年 10 月 26 日起在三星堆博物馆试运行，是三星堆博物馆在文化传播与博物馆数字化融合方向上的新项目。公开资料将其定义为全国首创的“交互式全景声 LED 穹顶”体验空间，强调“可看、可听、可交互”的复合型沉浸体验。 项目依托三星堆博物馆及古蜀文明内容资源，以数字影像、空间声场和互动机制为核心，试图将传统文物展示从“静态观看”延展为“沉浸体验”，让观众在剧场场景中感受古蜀文明的器物之美、天象观念与精神世界。 作为博物馆数字化体验项目，该剧场具有以下特征： 沉浸式空间尺度大 数字声画系统集成度高 互动参与机制明确 文化叙...",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8614dd42_9ec6ca71.jpg",
    "images": ["/manus-storage/image_1_8614dd42_9ec6ca71.jpg", "/manus-storage/image_2_7873f757_94fc19fa.jpg", "/manus-storage/image_3_4843648c_694c0af8.jpg", "/manus-storage/image_4_739c78c5_0a76a13f.jpg", "/manus-storage/image_5_97b93d7f_7e22f828.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "134",
    "title": "江口沉银博物馆",
    "category": "博物馆",
    "year": "2025年",
    "province": "四川",
    "description": "江口沉银博物馆以明末“江口沉银”历史事件为核心，通过考古发现与历史文献相结合，展示沉银遗址的历史价值与文化内涵。 作为重要的考古遗址展示馆，展陈设计需满足： · 突出历史事件叙事的完整性与感染力 · 强化空间氛围营造与视觉表达 · 提升观众沉浸体验 · 满足公共文化空间长期运营需求 · 重点体现超大型灯箱与整体调光系统的空间表现力 ________________________________________ 展陈设计策略 1. 历史叙事与空间氛围结合 空间叙事围绕： · 江口沉银历史背景 · 事件发展过程 · 考古发现与文化价值 · 沉银遗址的历史影响 通过展厅空间组织...",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_041040a3_43d2e835.jpg",
    "images": ["/manus-storage/image_1_041040a3_43d2e835.jpg", "/manus-storage/image_2_728d9c17_9f7681e9.jpg", "/manus-storage/image_3_fcf7c088_1df7958e.jpg", "/manus-storage/image_4_c812069e_cf4ad3fb.jpg", "/manus-storage/image_5_4c2ac6cf_f115c881.jpg", "/manus-storage/image_6_e66d12ed_7f8083ee.jpg", "/manus-storage/image_7_0a79e26f_fc9e44a3.jpg", "/manus-storage/image_8_47820422_350ec64e.jpg", "/manus-storage/image_9_5775c86d_caf7022f.jpg", "/manus-storage/image_10_2e08afb5_e8aeee55.jpg", "/manus-storage/image_11_d08e05ee_45a86a7b.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "133",
    "title": "随州市博物馆",
    "category": "专题展馆",
    "year": "2025年",
    "province": "湖北",
    "description": "随州博物馆以曾侯乙墓出土文物为核心，重点展示编钟文化与楚文化，是中国古代礼乐文明的重要展示窗口。 作为区域性重点博物馆，展陈设计需满足： · 突出青铜文化与礼乐文明特色 · 强化空间视觉效果与观众沉浸体验 · 重点体现超大型灯箱和整体调光系统的空间表现力 · 提升多媒体场景装置互动性 · 满足公共文化空间长期运营需求 ________________________________________ 展陈设计策略 1. 礼乐文化主线表达 空间叙事围绕： · 曾国历史与文化背景 · 曾侯乙墓考古发现 · 编钟与礼乐制度 · 楚文化艺术与工艺 通过主题分区与时间线结合，形成完整叙...",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8a2eed42_2ab3778e.jpg",
    "images": ["/manus-storage/image_1_8a2eed42_2ab3778e.jpg", "/manus-storage/image_2_778d5afe_db9bda57.jpg", "/manus-storage/image_3_288b6b79_ecd8b6ab.jpg", "/manus-storage/image_4_84324446_98b71500.jpg", "/manus-storage/image_5_987c74b7_f5a9bf13.jpg", "/manus-storage/image_6_68100a27_88ce5175.jpg", "/manus-storage/image_7_99ec6cfa_f62521a8.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "99",
    "title": "以太创服三周年--定制戒指",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "以太创服三周年为满三年的员工定制戒指，由衷地感谢3年来伙伴的挚真热情和用心的投入 感谢这一路的征途上有你。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "金属结构",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_702fa1d7_fa90cfe3.jpg",
    "images": ["/manus-storage/image_1_702fa1d7_fa90cfe3.jpg", "/manus-storage/image_2_30769283_ab36eb95.jpg", "/manus-storage/image_3_bfc9291b_e97d30ca.jpg", "/manus-storage/image_4_52cb6f35_2fbd8fdd.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "98",
    "title": "soloist specialty coffee",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "soloist specialty coffee 座落在798现代汽车中心一层，我公司负责soloist specialty coffee室内的菜单制作及户外招牌的景观立体发光字制作。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_b2c72c02_43fd34d3.jpg",
    "images": ["/manus-storage/image_1_b2c72c02_43fd34d3.jpg", "/manus-storage/image_2_3187b326_d3f7c81a.jpg", "/manus-storage/image_3_a8fdf73c_9432ecdd.jpg", "/manus-storage/image_4_1a6e3cc2_ef92a5ba.jpg", "/manus-storage/image_5_4ac6b785_b45cc654.jpg", "/manus-storage/image_6_a85a9ccd_c5c02449.jpg", "/manus-storage/image_7_85d842ad_da25267a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "97",
    "title": "《南京大屠杀史实展》",
    "category": "专题展馆",
    "year": "2024年",
    "province": "江苏",
    "description": "展览内容 展览结构 《南京大屠杀史实展》分为多个部分，涵盖了事件的背景、过程及其影响。展览通过文物、图片和多媒体展示，详细记录了1937年至1938年间日本侵略者在南京实施的暴行。 教育意义 展览不仅是对历史的回顾，也是对未来的警示。它强调了铭记历史的重要性，以防止类似悲剧重演。习近平总书记在参观时指出，历史不容篡改，任何否认南京大屠杀的言论都是对历史的背叛。 纪念活动 每年的12月13日是南京大屠杀死难者国家公祭日，这一天会举行各种纪念活动，包括国家公祭仪式。习近平总书记多次出席这些活动，并在展览中与幸存者交流，强调历史教育的重要性和对和平的珍视。 参观体验 参观《南京大...",
    "tags": [
      "多媒体技术"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_caf45d29_e7d1f979.jpg",
    "images": ["/manus-storage/image_1_caf45d29_e7d1f979.jpg", "/manus-storage/image_2_9230de13_fec78253.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_354ecbb5_d76a0dc4.jpg", "/manus-storage/image_5_b90f7792_aa9e1004.jpg", "/manus-storage/image_6_dee447cb_17170dd9.jpg", "/manus-storage/image_7_e2497e66_2bf18a37.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "95",
    "title": "伍台WOODSTAGE",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "伍台WOODSTAGE是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_8236583c_48372030.jpg",
    "images": ["/manus-storage/image_1_8236583c_48372030.jpg", "/manus-storage/image_2_fcbdb3dc_a24ac483.jpg", "/manus-storage/image_3_389e887c_fbe8af08.jpg", "/manus-storage/image_4_6eddb65c_7f5fcb47.jpg", "/manus-storage/image_5_1b1b5424_34d27c9f.jpg", "/manus-storage/image_6_74b0fcae_df2301f0.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "94",
    "title": "小红花大牛王",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "小红花大牛王室内定制可更换菜单，双面发光灯箱。",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_24aa063c_bf5c0881.jpg",
    "images": ["/manus-storage/image_1_24aa063c_bf5c0881.jpg", "/manus-storage/image_2_05ca23e2_1e31db3b.jpg", "/manus-storage/image_3_ef3c45eb_0d9fc921.jpg", "/manus-storage/image_4_60f382ad_034aeae1.jpg", "/manus-storage/image_5_1aa5b995_0ec87986.jpg", "/manus-storage/image_6_dfa0ea73_67460ece.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "93",
    "title": "冷光柔性灯带",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "led柔性灯带又称柔性霓虹管，是近期最新，也是最热门的一款LED突破性产品，它的出现是为了弥补玻璃霓虹管与光纤的不足，从而彻底取代。 相对玻璃霓虹管，柔性霓虹管具如下优点： 1、安全底电压，耗电小； 2、高亮度，光源是采用进口超高亮度LED串联而成； 3、长寿与耐用： 4、节能； 5、柔软； 6、安全；",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_75b2ba39_e66d4d4b.jpg",
    "images": ["/manus-storage/image_1_75b2ba39_e66d4d4b.jpg", "/manus-storage/image_2_f4c9b919_808bbb95.jpg", "/manus-storage/image_3_d64ce7fc_c6aef765.jpg", "/manus-storage/image_4_23377185_d612bb58.jpg", "/manus-storage/image_5_65345940_2113dfce.jpg", "/manus-storage/image_6_4a1b1dd4_271e228a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "92",
    "title": "北平机器工体店室内软装更新",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "北平机器工体店室内软装，整体墙面19.8米，边框现场拼接安装，画面为德国灯布整幅画面。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_76837136_e560addc.jpg",
    "images": ["/manus-storage/image_1_76837136_e560addc.jpg", "/manus-storage/image_2_07f6d702_6d7a517f.jpg", "/manus-storage/image_3_1b9f42fc_b5a9cfc1.jpg", "/manus-storage/image_4_ec8d250a_d79c8160.jpg", "/manus-storage/image_5_50cd34db_49abf30b.jpg", "/manus-storage/image_6_dd6c96e5_5a02cee8.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "91",
    "title": "北平机器工体店户外招牌",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "北平机器工体店户外招牌，发光字为铁壳烤漆，内置4000K3525防水贴片LED ，定制防水变压器，铁架焊接安装。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_daa469be_89197f68.jpg",
    "images": ["/manus-storage/image_1_daa469be_89197f68.jpg", "/manus-storage/image_2_b60d97d7_9c099bc9.jpg", "/manus-storage/image_3_81c00391_ddb23a8f.jpg", "/manus-storage/image_4_32c015a2_d1e24c3a.jpg", "/manus-storage/image_5_821be1ff_9890af7f.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "90",
    "title": "北京市城市管理委员会——2018年5月30日禁烟日宣传展板",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "北京市城市管理委员会——2018年5月30日禁烟日宣传展板 ，设计文件及制作",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_8a49e82c_3bbef3f1.jpg",
    "images": ["/manus-storage/image_1_8a49e82c_3bbef3f1.jpg", "/manus-storage/image_2_8086752b_ef61e701.jpg", "/manus-storage/image_3_b3d938dd_44036601.jpg", "/manus-storage/image_4_f6f019ed_90ca4b2b.jpg", "/manus-storage/image_5_ee3fda53_3e67cf9d.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "87",
    "title": "红十字室内软装 装饰",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "天使足迹 ACTIONS 红十字会基金会——基本原则 理事会成员展示",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_e85b166a_f42421a5.jpg",
    "images": ["/manus-storage/image_1_e85b166a_f42421a5.jpg", "/manus-storage/image_2_62f48e66_8c01c310.jpg", "/manus-storage/image_3_2733f165_71e22ffe.jpg", "/manus-storage/image_4_92fd55ee_b6be0f1a.jpg", "/manus-storage/image_5_e204ec73_4b798dd6.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg", "/manus-storage/image_7_2c40a6e0_ac80cbe3.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "86",
    "title": "北京市垃圾渣土管理处 更名牌匾制作",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "北京市垃圾渣土管理处更名为北京市卫生环境管理事务中心。重新悬挂木质牌匾。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_a96322a7_f91620ae.jpg",
    "images": ["/manus-storage/image_1_a96322a7_f91620ae.jpg", "/manus-storage/image_2_ae01e9e9_c29a101d.jpg", "/manus-storage/image_3_6c1861b1_7834d01b.jpg", "/manus-storage/image_4_9d9c1fd7_9505ee60.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "85",
    "title": "红十字基金会爱微笑鸟巢马拉松活动",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "红十字基金会爱微笑鸟巢马拉松活动 视觉 搭建 微笑征集",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_627cb3d6_4cb049ca.jpg",
    "images": ["/manus-storage/image_1_627cb3d6_4cb049ca.jpg", "/manus-storage/image_2_a9d99804_05434cc5.jpg", "/manus-storage/image_3_6f9cfbf7_a48f50d7.jpg", "/manus-storage/image_4_5a5a1f68_45b1954f.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "84",
    "title": "卡巴青少儿科技活动中心 怀柔新悦百货",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 怀柔新悦百货是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_aecf3028_1760280c.jpg",
    "images": ["/manus-storage/image_1_aecf3028_1760280c.jpg", "/manus-storage/image_2_9e4d91f5_762dfeef.jpg", "/manus-storage/image_3_14aea9d3_15ecfb01.jpg", "/manus-storage/image_4_b9a5b44d_e1cedc55.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "83",
    "title": "卡巴青少儿科技活动中心 通州",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 通州是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_e1e614ca_c2ac8bf0.jpg",
    "images": ["/manus-storage/image_1_e1e614ca_c2ac8bf0.jpg", "/manus-storage/image_2_f96ec5a0_401ae0c9.jpg", "/manus-storage/image_3_8aeb1985_b2867f30.jpg", "/manus-storage/image_4_8c21f2d7_97877c8a.jpg", "/manus-storage/image_5_8b55bcbd_97904f29.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "82",
    "title": "卡巴青少儿科技活动中心 马连道华睦大厦",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 马连道华睦大厦是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_7e734d2a_deddf647.jpg",
    "images": ["/manus-storage/image_1_7e734d2a_deddf647.jpg", "/manus-storage/image_2_180391a2_9f589f69.jpg", "/manus-storage/image_3_2817baa3_41f1b2fc.jpg", "/manus-storage/image_4_4be6f750_a8e2e17a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "81",
    "title": "卡巴青少儿科技活动中心 姚家园",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 姚家园是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "智能控制",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_c9d015d5_bcde9a0f.jpg",
    "images": ["/manus-storage/image_1_c9d015d5_bcde9a0f.jpg", "/manus-storage/image_2_86cd57c6_54c204c5.jpg", "/manus-storage/image_3_073ed05f_6efa59c9.jpg", "/manus-storage/image_4_d1fd3072_ddd762e4.jpg", "/manus-storage/image_5_2efb69d4_c0c4254a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "80",
    "title": "卡巴青少儿科技活动中心 天通苑",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 天通苑是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_bc5e7962_40f8161e.jpg",
    "images": ["/manus-storage/image_1_bc5e7962_40f8161e.jpg", "/manus-storage/image_2_92404f1a_182e04bc.jpg", "/manus-storage/image_3_bb854851_3ecf4ea6.jpg", "/manus-storage/image_4_42be0f11_bd5b5ccb.jpg", "/manus-storage/image_5_5022a3f6_6d2bbd04.jpg", "/manus-storage/image_6_1511819b_83738d5f.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "79",
    "title": "卡巴青少儿科技活动中心 和谐广场",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少儿科技活动中心 和谐广场是一个重要的活动项目，通过精心的策划和执行，展现了专业的活动管理能力。项目采用了先进的视听技术和创意的舞台设计，营造了专业而富有创意的活动氛围。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_9039fc8f_54cff66a.jpg",
    "images": ["/manus-storage/image_1_9039fc8f_54cff66a.jpg", "/manus-storage/image_2_d82cfdb7_30280684.jpg", "/manus-storage/image_3_f307cda0_bb177269.jpg", "/manus-storage/image_4_e2834fc8_1f828aaa.jpg", "/manus-storage/image_5_acface3e_b8c6e2e1.jpg", "/manus-storage/image_6_a2329844_cbaea7c9.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "78",
    "title": "朝阳区检查院标识系统",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "朝阳区检查院标识系统更新",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_f3166fcf_dabaa228.jpg",
    "images": ["/manus-storage/image_1_f3166fcf_dabaa228.jpg", "/manus-storage/image_2_74bed294_3928c299.jpg", "/manus-storage/image_3_ce946d13_45f3f42b.jpg", "/manus-storage/image_4_ccb6627d_c5f95574.jpg", "/manus-storage/image_5_7ee837b4_14373fa7.jpg", "/manus-storage/image_6_3f926cec_6303e861.jpg", "/manus-storage/image_7_c3a51664_3a5c3331.jpg", "/manus-storage/image_8_022e3400_3150432f.jpg", "/manus-storage/image_9_1b25bb7e_fd7b5f3a.jpg", "/manus-storage/image_10_d841871a_73098e30.jpg", "/manus-storage/image_11_7f4df560_ed9cc0c6.jpg", "/manus-storage/image_12_1fbcfdca_83507b88.jpg", "/manus-storage/image_13_93fc9f6a_48b21355.jpg", "/manus-storage/image_14_f415eba5_c779e40e.jpg", "/manus-storage/image_15_2a0c995f_b7bb9d63.jpg", "/manus-storage/image_16_0a20dacb_4b99af50.jpg", "/manus-storage/image_17_566575c5_9ebe014d.jpg", "/manus-storage/image_18_67dc8468_802288d8.jpg", "/manus-storage/image_19_d6300f29_6e14f206.jpg", "/manus-storage/image_20_2016485a_c3edc743.jpg", "/manus-storage/image_21_98888058_f0b0c06e.jpg", "/manus-storage/image_22_403047fa_23e1b3e9.jpg", "/manus-storage/image_23_a74cd927_82989315.jpg", "/manus-storage/image_24_ef36e991_9dfc3443.jpg", "/manus-storage/image_25_3b59d11b_d19bc83d.jpg", "/manus-storage/image_26_bf69a526_319aaf7f.jpg", "/manus-storage/image_27_add6545d_32344a46.jpg", "/manus-storage/image_28_b056ad94_798a015e.jpg", "/manus-storage/image_29_81510689_fa8c0228.jpg", "/manus-storage/image_30_a87673e4_0e31fbf3.jpg", "/manus-storage/image_31_054cfd76_3efdc989.jpg", "/manus-storage/image_32_14af702f_ca707a7a.jpg", "/manus-storage/image_33_76541046_bdf3511d.jpg", "/manus-storage/image_34_e8a7c7a5_a4f3a5be.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "76",
    "title": "卡巴青少儿科技活动中心 常营店-长楹天街购物中心",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "8月10日测量跟紧确定走线及开始出整体方案。 8月20日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_de78b6cd_eef92de1.jpg",
    "images": ["/manus-storage/image_1_de78b6cd_eef92de1.jpg", "/manus-storage/image_2_aaeac28c_2547aeab.jpg", "/manus-storage/image_3_9d5aeaa0_5541a26d.jpg", "/manus-storage/image_4_dce6bb39_db60903a.jpg", "/manus-storage/image_5_be131354_d7d96170.jpg", "/manus-storage/image_6_cc161231_b5ea1938.jpg", "/manus-storage/image_7_c75720ec_8b7983f6.jpg", "/manus-storage/image_8_8c3aea08_32a26553.jpg", "/manus-storage/image_9_85c352fc_d161d360.jpg", "/manus-storage/image_10_e11079d4_becf2c17.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "74",
    "title": "卡巴青少儿科技活动中心 北店时代广场(回龙观店)三层",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "6月10日测量跟紧确定走线及开始出整体方案。 7月3日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 7月5日安装室内外指示及形象系统及楼道灯箱 7月7日安装楼道灯箱 2016年7月10号施工完毕。",
    "tags": [
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_d011f14d_4c35c5e4.jpg",
    "images": ["/manus-storage/image_1_d011f14d_4c35c5e4.jpg", "/manus-storage/image_2_3a0ddee6_a13c7efd.jpg", "/manus-storage/image_3_fa728804_9d5c1674.jpg", "/manus-storage/image_4_83728074_91554c96.jpg", "/manus-storage/image_5_73c19bee_1f7ca4e1.jpg", "/manus-storage/image_6_526c3fc1_6d337cf7.jpg", "/manus-storage/image_7_19987799_5a47adf4.jpg", "/manus-storage/image_8_ec2cf354_b0461faf.jpg", "/manus-storage/image_9_ad8c84e4_8c170515.jpg", "/manus-storage/image_10_71de710b_c98abee7.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "73",
    "title": "卡巴青少儿科技活动中心 蓝色港湾(五棵松店)四层",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "6月01日测量跟紧确定走线及开始出整体方案。 6月10日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 6月12日安装户外发光字，走线及发光字的安装 6月16日安装室内外指示及形象系统及楼道灯箱 4月21日安装楼道灯箱 2016年6月16号施工完毕。",
    "tags": [
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_484afe32_f58d9262.jpg",
    "images": ["/manus-storage/image_1_484afe32_f58d9262.jpg", "/manus-storage/image_2_444572a8_8491d3a1.jpg", "/manus-storage/image_3_24a0f8f0_895443b2.jpg", "/manus-storage/image_4_266bc225_d60c4673.jpg", "/manus-storage/image_5_cfb4dc22_72a2c47a.jpg", "/manus-storage/image_6_53bcc6f4_ff19e3a0.jpg", "/manus-storage/image_7_d59a837c_4e26a948.jpg", "/manus-storage/image_8_5b51bebb_c4ea6024.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "72",
    "title": "博爱单车全球志愿服务行动启动仪式",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "5 月 15 日，红十字/红新月与“一带一路”同行暨“博爱单车”全球志愿服务行动在京启动。中国红十字会会长、红十字会与红新月会国际联合会副主席陈竺，红十字会与红新月会国际联合会秘书长哈吉 · 阿西，红十字国际委员会东亚地区代表处主任裴道博，红十字会与红新月会国际联合会东亚地区代表处主任彭玉美，巴基斯坦红新月会主席赛义德 · 伊拉希，吉尔吉斯斯坦红新月会会长阿扎玛提 · 巴拉里诺夫，塔吉克斯坦红新月会会长赛迪 · 库尔布诺夫，中国红十字会党组书记、常务副会长徐科，副会长郭长江、王海京、王汝鹏、王平，中联部、商务部、国家卫计委以及武警总医院、华山医院、北京 999 急救中心等相...",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_45b8b5db_4e2d90e3.jpg",
    "images": ["/manus-storage/image_1_45b8b5db_4e2d90e3.jpg", "/manus-storage/image_2_b76eb7b4_a5b8cfe3.jpg", "/manus-storage/image_3_5c88c730_58f30cb1.jpg", "/manus-storage/image_4_b360a1eb_3d79f16f.jpg", "/manus-storage/image_5_de554411_ab1798f8.jpg", "/manus-storage/image_6_e659551d_78d64e5e.jpg", "/manus-storage/image_7_d3695412_0a4dbf52.jpg", "/manus-storage/image_8_096ac9f9_78f6c3a2.jpg", "/manus-storage/image_9_1c1b9da3_8e2a1279.jpg", "/manus-storage/image_10_911c4a58_98911d1f.jpg", "/manus-storage/image_11_aa5fd08e_b732aae6.jpg", "/manus-storage/image_12_88cb17b4_3b1ce41f.jpg", "/manus-storage/image_13_7d30d333_735d6e5b.jpg", "/manus-storage/image_14_1f391e26_2e8a3735.jpg", "/manus-storage/image_15_b27e0584_50cbd5fe.jpg", "/manus-storage/image_16_41fe08a1_53aff514.jpg", "/manus-storage/image_17_f07b9cb6_a315cc0d.jpg", "/manus-storage/image_18_46ec42aa_1b053039.jpg", "/manus-storage/image_19_32fc44b4_005ec31c.jpg", "/manus-storage/image_20_9122157f_fc25c932.jpg", "/manus-storage/image_21_4ddb4fb5_4b5dd7d2.jpg", "/manus-storage/image_22_b561fdcc_dd0388d0.jpg", "/manus-storage/image_23_e23f3d51_a554b1df.jpg", "/manus-storage/image_24_5744c051_1ac938d6.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "67",
    "title": "卡巴青少年活动中心林萃路店视觉补充",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "卡巴青少年活动中心林萃路店电梯广告更换 此次广告位是在两个24小时不停止的电梯中 采用黑胶车身贴为画面材质 因为电梯不停止，在施工过程中必须快速更换，电梯门随时都会开启 在5月12日晚11点第一次安装，人员相对比较少的货梯一次安装成功，而在观光电梯安装过程中，因乘坐电梯人员太过频繁，安装失败。 5月14日11点30开始第二次安装，准备了两幅画面，分析电梯运载规律一共有四层，二层为网吧，四层为宾馆和一个二十四小时健身房，而且不能停止电梯，时刻都有人员上下。 所以我们把电梯停到三楼进行安装，这样1，2，4楼假如有人使用电梯时，我们会有20秒反应时间，安装此方法一次安装成功。安装...",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "66",
    "title": "课工厂创意学院DREAM2049校区一期户外视觉系统",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "4月01日同二期装修同步开始做整体视觉方案。 4月20日确定视觉设计方案，确定内容有整体内部软装，外立面视觉系统，标识标牌，及形象系统制作。 4月30日安装主形象墙标识。 5月9日安装室外指示及形象系统 5月12日安装室外指示及形象系统 2015年5月12日一期基础视觉设计制作完毕。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "灯箱亮化",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg", "/manus-storage/image_7_0a79e26f_fc9e44a3.jpg", "/manus-storage/image_8_01e9c266_edc01cea.jpg", "/manus-storage/image_9_0674494d_35889fd1.jpg", "/manus-storage/image_10_0c184633_e7afc34d.jpg", "/manus-storage/image_11_0e34c708_494b877d.jpg", "/manus-storage/image_12_02a12836_a289829a.jpg", "/manus-storage/image_13_312dced6_5eaacd92.jpg", "/manus-storage/image_14_0b8f82d3_e4af5383.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "65",
    "title": "你的微笑世界很美 中国红十字基金会笑脸征集活动 第三日",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "你的微笑世界很美 中国红十字基金会笑脸征集活动在北京林业大学展开 为期一天的活动征集了600多个市民手绘的笑脸",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "精细工艺",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "64",
    "title": "你的微笑世界很美 中国红十字基金会笑脸征集活动 第二日",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "你的微笑世界很美 中国红十字基金会笑脸征集活动在望京新荟城购物中心5层展开 为期一天的活动征集了400个市民手绘的笑脸",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "63",
    "title": "你的微笑世界很美 中国红十字基金会笑脸征集活动 第一日",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "你的微笑世界很美 中国红十字基金会笑脸征集活动在望京新荟城购物中心5层展开 为期一天的活动征集了340个市民手绘的笑脸",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "灯箱亮化",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "62",
    "title": "卡巴青少儿科技活动中心 华创生活广场(林萃路店)三层",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "4月01日测量跟紧确定走线及开始出整体方案。 4月16日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 4月18日安装户外发光字，走线及发光字的安装 4月20日安装室内外指示及形象系统 4月21日安装楼道灯箱 2016年4月21号施工完毕。",
    "tags": [
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_ddee475a_09fd40f6.jpg",
    "images": ["/manus-storage/image_1_ddee475a_09fd40f6.jpg", "/manus-storage/image_2_2652a18e_38614693.jpg", "/manus-storage/image_3_0b61bc63_d9b498b9.jpg", "/manus-storage/image_4_522fe449_7ed9e3b9.jpg", "/manus-storage/image_5_70831c86_a5c9bead.jpg", "/manus-storage/image_6_e7e3520c_f30d83c6.jpg", "/manus-storage/image_7_ba57b852_ff145d34.jpg", "/manus-storage/image_8_fa5361aa_7e6c7633.jpg", "/manus-storage/image_9_9b351eaa_3e59a453.jpg", "/manus-storage/image_10_7119e3b3_192dda54.jpg", "/manus-storage/image_11_dbba0c6d_b8f76293.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "61",
    "title": "楼体户外广告更换卡巴青少年活动中心及范范摄影",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "2017年4月7日 23:30更换两副户外广告画面 4月8日5:00更换完毕 本次更换主要使用刀刮布内打光画面，威特机器制作 采用25吨吊车协同安装 制作完成时是华创生活广场当时效果最好的画面",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "金属结构",
      "精细工艺",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_66f6ce9b_b53c4ea7.jpg",
    "images": ["/manus-storage/image_1_66f6ce9b_b53c4ea7.jpg", "/manus-storage/image_2_30ee5642_61e00291.jpg", "/manus-storage/image_3_496dd8ce_f0fa69c4.jpg", "/manus-storage/image_4_6b1e27dc_88bb4433.jpg", "/manus-storage/image_5_a20d0ccf_4d750c13.jpg", "/manus-storage/image_6_61923bee_68035301.jpg", "/manus-storage/image_7_f5900fe6_ff7ed3ed.jpg", "/manus-storage/image_8_d298d022_755ecc80.jpg", "/manus-storage/image_9_873ff655_602c9df4.jpg", "/manus-storage/image_10_8e7bc054_9716d2fa.jpg", "/manus-storage/image_11_deac0eca_d3f13e9e.jpg", "/manus-storage/image_12_77329e49_a808d3ac.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "60",
    "title": "北京市城市管理委员会视觉系统更换",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "北京市城市管理委员会视觉系统的设计制作安装 主要工作有根据VI系统设计新的指示系统，用时一年。 17年3月23日确定方案，我们采取了四色丝网印刷，威特uv,烤漆，定制活动磁扣等工艺。采用PLEXIGLAS®宝克力®板材来保证门牌的长久的耐用性及易维护性。 17年3月30日完成东西区三栋楼300余块导视系统的更新。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "灯箱亮化",
      "金属结构",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "59",
    "title": "卡巴青少儿科技活动中心 花园桥校区",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "6月25日测量跟紧确定走线及开始出整体方案。 6月28日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 2016年7月4号施工完毕。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "58",
    "title": "北京市城市管理委员会挂牌仪式",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "北京市城市管理委员会将正式挂牌。由于市城管委在市市政市容委的基础上设立，这意味着“北京市市政市容管理委员会”这块牌子将告别历史。 北京市副市长张建东与市城市管理委员会主任孙新军共同为新成立的北京市城市管理委员会揭牌。 以北京市市政市容委为基础的新机构——北京市城市管理委员会今天正式挂牌成立。新组建的城市管理委员会被确定为北京市城市管理的主管部门。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "57",
    "title": "卡巴青少儿科技活动中心 唐人街校区",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "12月25日测量跟紧确定走线及开始出整体方案。 12月28日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 2017年1月6号施工完毕。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_4_c7fc2ab0_352f9075.jpg",
    "images": ["/manus-storage/image_4_c7fc2ab0_352f9075.jpg", "/manus-storage/image_5_4678ee40_19f63185.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "56",
    "title": "卡巴青少儿科技活动中心 公益西桥校区",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "1月4日测量跟紧确定走线及开始出整体方案。 1月7日确定方案开始制作，制作内容有整体内部软装，外墙发光字，标识标牌，及形象系统制作。 2017年1月14号施工完毕。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_684a7d7b_57551ecf.jpg",
    "images": ["/manus-storage/image_1_684a7d7b_57551ecf.jpg", "/manus-storage/image_2_257c1a4a_4b2f8a1b.jpg", "/manus-storage/image_3_e6acb855_c7519e49.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "55",
    "title": "卡巴Kabba青少年活动中心",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "因宣传需要需要做一个新灯箱。 我方派出工程师检测以前架体发现原有灯箱结构为25mm非国标方管焊接，大部分已经生锈，在没有封镀锌板的情况下，前方保利布已经被撕开，楼下有停车场及行人，情况比较危险。 所以我方采取的方案是拆掉原有钢架，用40mm国标镀锌方管焊焊接架体，1.2mm镀锌板做底，刀刮布做画面，四周加不锈钢封边，光源用6个100wLED射灯，现场用25吨吊车安装，现场制作用时7个小时，安装2小时，加固4小时。",
    "tags": [
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "金属结构",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_55cc6ca5_f9b55629.jpg",
    "images": ["/manus-storage/image_1_55cc6ca5_f9b55629.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "54",
    "title": "FineFine范范影像",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "影楼婚纱店招牌灯箱",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_0046f361_756e2f28.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "52",
    "title": "虎牙制服美人",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "《制服美人》是国内直播界顶级主播大型选拔综艺，由虎牙直播联合国内一流的制作团队和经纪公司打造，将从2016年10月15日起，每周六晚直播。每周一个劲爆的制服主题，由8位170cm以上、身材骄人的妹纸选手性感演绎，以获取的礼物数量争夺有限的席位。 而你将全程围观她们在夺冠征途中的种种努力，亲身体验后宫甄嬛传的酸爽，更是可以送礼物定乾坤，壕权在握，“认领”你的宝宝、“制服”你的美人，真正感受“翻牌子”的刺激，决定她们的出人头地和升降去留。 每期活动包含各种游戏环节，美女整蛊、热辣健身、角色扮演、欢歌热舞只是小儿科，更有“擦玻璃”环节热辣出炉：每个游戏结束后美女都会进入场地中央的...",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "智能控制",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_083cfe9d_b9f3357a.jpg",
    "images": ["/manus-storage/image_1_083cfe9d_b9f3357a.jpg", "/manus-storage/image_2_88a3ff30_71e83be2.jpg", "/manus-storage/image_4_38a06ee7_7f7c1c05.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "43",
    "title": "中雍投资有限公司",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "中雍投资有限公司室外灯箱",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "灯箱亮化",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_1dd5da1d_a9922cbb.jpg",
    "images": ["/manus-storage/image_1_1dd5da1d_a9922cbb.jpg", "/manus-storage/image_2_fb6c0d9a_95c20135.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "42",
    "title": "粤海湘情",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "粤海湘情",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_3a624cf9_9c29f9e7.jpg",
    "images": ["/manus-storage/image_1_3a624cf9_9c29f9e7.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "41",
    "title": "雷克萨斯北京蓝色港湾活动",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "雷克萨斯北京蓝色港湾活动",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "金属结构",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_26ad2962_be631542.jpg",
    "images": ["/manus-storage/image_1_26ad2962_be631542.jpg", "/manus-storage/image_2_3ee1e859_20d88012.jpg", "/manus-storage/image_3_a504ed30_2f6c4716.jpg", "/manus-storage/image_4_3a59d5bd_8f022bbb.jpg", "/manus-storage/image_5_2484ba65_9a636599.jpg", "/manus-storage/image_6_3df6de48_730ade54.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "40",
    "title": "北京华尔道夫酒店",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "北京华尔道夫酒店室内外指示",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_17819653_2eda5e81.jpg",
    "images": ["/manus-storage/image_1_17819653_2eda5e81.jpg", "/manus-storage/image_2_cfe4a504_85348146.jpg", "/manus-storage/image_3_fc1a055e_a33b5bc5.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "39",
    "title": "国家海洋局背板搭建",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "国家海洋局背板搭建",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_1d8572df_a85c66da.jpg",
    "images": ["/manus-storage/image_1_1d8572df_a85c66da.jpg", "/manus-storage/image_2_c671fb67_f19c04db.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "38",
    "title": "努比亚z5全球首发仪式",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "2012年12月26日，nubia Z5发布",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_16905453_d09a8b6e.jpg",
    "images": ["/manus-storage/image_1_16905453_d09a8b6e.jpg", "/manus-storage/image_2_60720d3b_6b70456c.jpg", "/manus-storage/image_3_f32fbd4f_0afdf688.jpg", "/manus-storage/image_4_7f0f6748_43a01f5f.jpg", "/manus-storage/image_5_7816b083_71b56b6d.jpg", "/manus-storage/image_6_54dadfa9_d68bd780.jpg", "/manus-storage/image_7_95f9f586_e1010790.jpg", "/manus-storage/image_8_4b9b3a24_dab636fb.jpg", "/manus-storage/image_9_7465e42e_153a975a.jpg", "/manus-storage/image_10_d95556c4_ae255451.jpg", "/manus-storage/image_11_2c4b500d_fbb58781.jpg", "/manus-storage/image_12_adfe7491_668d2d37.jpg", "/manus-storage/image_13_e178ed65_815a1805.jpg", "/manus-storage/image_14_87246fc7_8cd80a9a.jpg", "/manus-storage/image_15_c6f4084a_bb0783fc.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "37",
    "title": "江西宜春驻京办楼顶大字",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "江西宜春驻京办楼顶大字",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_71857902_95f586f1.jpg",
    "images": ["/manus-storage/image_1_71857902_95f586f1.jpg", "/manus-storage/image_2_3e7525d3_dd10a3ee.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "36",
    "title": "中铁建工铝塑板",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "中铁建工铝塑板",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_56c3f789_3e7cac09.jpg",
    "images": ["/manus-storage/image_1_56c3f789_3e7cac09.jpg", "/manus-storage/image_2_e3474295_ce73ba0e.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "35",
    "title": "12351工会服务站",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "工会服务站灯箱",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "金属结构",
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_6ef73c16_7f4f84db.jpg",
    "images": ["/manus-storage/image_1_6ef73c16_7f4f84db.jpg", "/manus-storage/image_2_9827e99e_70629b71.jpg", "/manus-storage/image_3_97d8f0a8_a98039b1.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "34",
    "title": "北京理工大学楼体大字",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "北京理工大学楼体大字",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_16820b31_2a52f608.jpg",
    "images": ["/manus-storage/image_1_16820b31_2a52f608.jpg", "/manus-storage/image_2_33e6d7a9_c6b63073.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "33",
    "title": "浙商银行 北京分行 整体标识",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "浙商银行 北京分行 整体标识",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_fae37ebf_e1b3a900.jpg",
    "images": ["/manus-storage/image_1_fae37ebf_e1b3a900.jpg", "/manus-storage/image_2_4df88865_67ca00c3.jpg", "/manus-storage/image_3_402e96d9_55979437.jpg", "/manus-storage/image_4_4f5ea264_215a4136.jpg", "/manus-storage/image_5_cd5c9707_ccca5ebe.jpg", "/manus-storage/image_6_e4fbc4aa_957de861.jpg", "/manus-storage/image_7_d807f89b_b529c5c0.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "32",
    "title": "西城动物卫生监督所",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "2014年西城动物卫生监督所室内外指示系统",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_2f427b5d_85574810.jpg",
    "images": ["/manus-storage/image_1_2f427b5d_85574810.jpg", "/manus-storage/image_2_4e95d33e_d3d01973.jpg", "/manus-storage/image_3_aa6399cf_40b9dfad.jpg", "/manus-storage/image_4_dad4da59_8e584480.jpg", "/manus-storage/image_5_b4281f4c_88b8204b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "31",
    "title": "各类奖杯奖牌",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "各类奖杯奖牌",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_901bfb36_a61e99e3.jpg",
    "images": ["/manus-storage/image_1_901bfb36_a61e99e3.jpg", "/manus-storage/image_2_5afc2cbb_b9c64d30.jpg", "/manus-storage/image_3_a2f05a31_3f7ecb49.jpg", "/manus-storage/image_4_e44d0be1_6940acdd.jpg", "/manus-storage/image_5_139db085_56c7e5f0.jpg", "/manus-storage/image_6_e69a58c0_becdd56f.jpg", "/manus-storage/image_7_982e8530_cd785d3f.jpg", "/manus-storage/image_8_5f09571c_edee3843.jpg", "/manus-storage/image_9_9eca4a5c_2b367a09.jpg", "/manus-storage/image_10_87b5f270_f233dc22.jpg", "/manus-storage/image_11_0e34c708_494b877d.jpg", "/manus-storage/image_12_1a4ae1e0_583da6f8.jpg", "/manus-storage/image_13_827995dc_89231fca.jpg", "/manus-storage/image_14_3c4d5f55_64d74414.jpg", "/manus-storage/image_15_9d09cc53_d699b484.jpg", "/manus-storage/image_16_6ed00c1d_3a9f4d8d.jpg", "/manus-storage/image_17_3c01198d_b6cfc7a6.jpg", "/manus-storage/image_18_7e56886e_4da2cc9c.jpg", "/manus-storage/image_19_9bb9cb5e_ffd46b3b.jpg", "/manus-storage/image_20_17dccab6_7c40bf64.jpg", "/manus-storage/image_21_a61840ee_a2ca85b2.jpg", "/manus-storage/image_22_f107016a_9cc8d120.jpg", "/manus-storage/image_23_6d136c09_9743820a.jpg", "/manus-storage/image_24_a00becaf_8a7cfac3.jpg", "/manus-storage/image_25_260a140e_8c1ccf2d.jpg", "/manus-storage/image_26_902e7a52_bb85bc12.jpg", "/manus-storage/image_27_71933a0e_096c6a0e.jpg", "/manus-storage/image_28_8f8f2d15_cb1e6a2e.jpg", "/manus-storage/image_29_6de65e1b_8070b93f.jpg", "/manus-storage/image_30_9787d377_bee064ba.jpg", "/manus-storage/image_31_84ca8599_e00a453d.jpg", "/manus-storage/image_32_b55f623a_079b81de.jpg", "/manus-storage/image_33_db08d997_6e169982.jpg", "/manus-storage/image_34_a5d697bb_e8a86801.jpg", "/manus-storage/image_35_1432bc57_43902844.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "30",
    "title": "最终幻想北京发布会",
    "category": "活动搭建",
    "year": "2024年",
    "province": "北京",
    "description": "最终幻想北京发布会",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_57b7dd43_aa41516d.jpg",
    "images": ["/manus-storage/image_1_57b7dd43_aa41516d.jpg", "/manus-storage/image_2_323e8aca_06118e0d.jpg", "/manus-storage/image_3_a27ad2e9_7bd50a42.jpg", "/manus-storage/image_4_277bfc72_956dba95.jpg", "/manus-storage/image_5_e9b92062_3e41360d.jpg", "/manus-storage/image_6_aeb49d35_a3c70f85.jpg", "/manus-storage/image_7_71f15b5e_e3305aed.jpg", "/manus-storage/image_8_cb25f270_afd9935c.jpg", "/manus-storage/image_9_7cd88ae6_9d8ecd14.jpg", "/manus-storage/image_10_ee72ea24_8cdd2cf6.jpg", "/manus-storage/image_11_ad72c15f_d548525c.jpg", "/manus-storage/image_12_be272bbd_75881725.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "127",
    "title": "庆祝中国红十字会成立120周年摄影展 搭建",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "2024年是中国红十字会成立120周年。为系统回顾中国红十字事业发展历程，弘扬“人道、博爱、奉献”的红十字精神，《生命刻度：新时代红十字影像志》摄影展在北京举办。 展览由中国红十字会总会主办，通过摄影影像与实物展陈相结合的方式，集中呈现中国红十字会在应急救援、医疗救护、人道救助及国际合作等领域的实践成果。 展览面向公众开放，具有显著的社会教育意义与公益传播价值，累计吸引大量观众参观，形成良好社会反响 。 作为专题摄影展项目，本项目具有以下特征： 以影像为核心展示媒介 内容时间跨度长 叙事以人物与事件为主 情感表达突出 互动体验参与性强 在此背景下，展陈设计需实现影像叙事、情...",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_ecb4bba9_c92b86c1.jpg",
    "images": ["/manus-storage/image_1_ecb4bba9_c92b86c1.jpg", "/manus-storage/image_2_b6229345_0a356ecd.jpg", "/manus-storage/image_3_8058a8d0_b0a43357.jpg", "/manus-storage/image_4_f9263fcc_e8b4d4b0.jpg", "/manus-storage/image_5_03eeca17_e453b2de.jpg", "/manus-storage/image_6_1414b13e_249f2c14.jpg", "/manus-storage/image_7_aa4bb82d_0c13f261.jpg", "/manus-storage/image_8_36e14359_04c9e866.jpg", "/manus-storage/image_9_a2563711_a0d40346.jpg", "/manus-storage/image_10_5a633cd7_72b75c8a.jpg", "/manus-storage/image_11_a07aae23_66cf10f0.jpg", "/manus-storage/image_12_5065b64d_8d4894be.jpg", "/manus-storage/image_13_ed68e3f9_4175be76.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "126",
    "title": "到梦想里去，“伊利营养2030”公益行动艺术体验展亮相尤伦斯",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "展览亮点 展览内容：展出366幅图片和影像资料，展示了“伊利营养2030”公益行动自2017年启动以来的成就，特别是其对偏远地区儿童的影响。该行动已累计投入1亿元，惠及超过70万儿童。 艺术作品：多位国内艺术家以“公益影像”为灵感创作作品，表达孩子们对梦想的坚守。作品包括光环元素的足球装置、透明少年雕塑及嵌入千纸鹤的儿童雕塑等，皆传达出对平等、看见和纯粹的理解。 互动与参与 展览特别设置了“梦想车票”，参观者可以在上面写下对孩子们的祝福，并投递到“梦想信箱”，这些寄语将被带给远方的孩子们。此外，还推出了名为“摇摇历”的文创产品，汇集了展览中的366幅图片，以每日一图的形式传...",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "精细工艺",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_c3d7b36e_98fd763d.jpg",
    "images": ["/manus-storage/image_1_c3d7b36e_98fd763d.jpg", "/manus-storage/image_5_9bfb94b2_eaa2122c.jpg", "/manus-storage/image_8_7f0573c6_8f90b4c2.jpg", "/manus-storage/image_12_785cb410_a997b519.jpg", "/manus-storage/image_13_312dced6_5eaacd92.jpg", "/manus-storage/image_6_0b5ca2a2_8ac75d26.jpg", "/manus-storage/image_7_0a79e26f_fc9e44a3.jpg", "/manus-storage/image_8_01e9c266_edc01cea.jpg", "/manus-storage/image_9_0674494d_35889fd1.jpg", "/manus-storage/image_10_0c184633_e7afc34d.jpg", "/manus-storage/image_11_0e34c708_494b877d.jpg", "/manus-storage/image_12_02a12836_a289829a.jpg", "/manus-storage/image_13_312dced6_5eaacd92.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "120",
    "title": "中华瑰宝——中国非物质文化遗产和工艺美术展",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "在庆祝“一带一路”倡议提出十周年之际，中国工艺美术馆举办了一场特别的展览，展示了与这一重要倡议相关的艺术作品。此次展览由博鳌亚洲论坛、中国美术馆及中国文化人物杂志社共同主办，展期从2023年11月26日至12月6日。 展览亮点 10月18日上午，国家主席习近平夫人彭丽媛邀请出席第三届“一带一路”国际合作高峰论坛的外方领导人夫人参观中国工艺美术馆（中国非物质文化遗产馆） 主题与内容：展览以“共绘丝路文明”为主题，旨在通过艺术作品展示“一带一路”倡议所促进的文化交流和合作。参与的艺术家们通过各种艺术形式表达了对丝绸之路文化的理解与诠释。 艺术作品：展览汇集了来自不同国家和地区的...",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "智能控制"
    ],
    "image": "/manus-storage/image_3_95240f36_74535160.jpg",
    "images": ["/manus-storage/image_3_95240f36_74535160.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "119",
    "title": "北平机器  标识",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "北平机器  标识是一个专业的标识导向系统项目，通过系统的标识设计和导向规划，优化了用户的空间体验。项目采用了高质量的材料和精细的制作工艺，确保了标识的耐久性和视觉效果。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "智能控制",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_ae74111a_6b4515db.jpg",
    "images": ["/manus-storage/image_1_ae74111a_6b4515db.jpg", "/manus-storage/image_2_893084aa_220878e3.jpg", "/manus-storage/image_3_0bdf9055_91ea341b.jpg", "/manus-storage/image_4_3fb17663_0a39acab.jpg", "/manus-storage/image_5_919bb506_7c50cf15.jpg", "/manus-storage/image_6_498218c1_dfeeb200.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "118",
    "title": "北京大学 红十会救急培训教室 装饰",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "北京大学 红十会救急培训教室 装饰是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_3710ae9b_ae77b816.jpg",
    "images": ["/manus-storage/image_1_3710ae9b_ae77b816.jpg", "/manus-storage/image_2_a31f9e36_e8282a71.jpg", "/manus-storage/image_3_c069553f_76f45e55.jpg", "/manus-storage/image_4_d878be82_6a7c1ae4.jpg", "/manus-storage/image_5_ab9df3cf_b902ae20.jpg", "/manus-storage/image_6_c1fd7302_27c45444.jpg", "/manus-storage/image_7_a31b5468_b227b77b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "117",
    "title": "幻彩发光字",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "幻彩发光字是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_19d490f2_97fe8002.jpg",
    "images": ["/manus-storage/image_1_19d490f2_97fe8002.jpg", "/manus-storage/image_2_dcdad696_a008f1d6.jpg", "/manus-storage/image_3_98559b6c_16b967e8.jpg", "/manus-storage/image_4_021f6e61_9d94bc1b.jpg", "/manus-storage/image_5_05785e7c_f77ddb4a.jpg", "/manus-storage/image_6_162f11e3_dd1f4b7c.jpg", "/manus-storage/image_7_e8648476_5374aa99.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "115",
    "title": "中国文化遗产 标志制作安装",
    "category": "专题展馆",
    "year": "2024年",
    "province": "北京",
    "description": "中国文化遗产 标志制作安装是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_950d67f5_bc52cca1.jpg",
    "images": ["/manus-storage/image_1_950d67f5_bc52cca1.jpg", "/manus-storage/image_2_d2c436ec_8c3bf115.jpg", "/manus-storage/image_3_0dfd79bb_d657561d.jpg", "/manus-storage/image_4_bc881169_9decf768.jpg", "/manus-storage/image_5_3e21d1f5_9049a1eb.jpg", "/manus-storage/image_6_d8da3693_985de44e.jpg", "/manus-storage/image_7_1ca9c627_dc3c58f2.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "114",
    "title": "山东博物馆-仿古铜展",
    "category": "博物馆",
    "year": "2024年",
    "province": "北京",
    "description": "山东博物馆仿古铜博物馆，室内卡布灯箱，及墙面丝网印刷。",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_e632fe17_ab221ae9.jpg",
    "images": ["/manus-storage/image_1_e632fe17_ab221ae9.jpg", "/manus-storage/image_2_63f50782_f840e2aa.jpg", "/manus-storage/image_3_5c08772e_e7d24eb1.jpg", "/manus-storage/image_4_39629b75_3dc172c8.jpg", "/manus-storage/image_5_995b1a28_cb212730.jpg", "/manus-storage/image_6_7e8fd3ef_cbb8c708.jpg", "/manus-storage/image_7_b6531a01_79a8e7f7.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "113",
    "title": "山东博物馆—大道之行 山东近现代历史文化展",
    "category": "博物馆",
    "year": "2024年",
    "province": "北京",
    "description": "山东博物馆基本陈列“大道之行，此次历史文化展览中我方承担制作了亚克力烤漆立体字，及亚克力装置品。",
    "tags": [
      "制作工艺"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_05fc0fed_510ab33c.jpg",
    "images": ["/manus-storage/image_1_05fc0fed_510ab33c.jpg", "/manus-storage/image_2_e6772b10_5269a402.jpg", "/manus-storage/image_3_e3f5f442_3e674967.jpg", "/manus-storage/image_4_5e0a144a_b3729d80.jpg", "/manus-storage/image_5_41a17473_df04feae.jpg", "/manus-storage/image_6_40858f0b_7881f316.jpg", "/manus-storage/image_7_adf7f3ea_7595325b.jpg", "/manus-storage/image_8_a4957115_a2b30393.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "111",
    "title": "中国科学院建院70周年",
    "category": "博物馆",
    "year": "2024年",
    "province": "北京",
    "description": "中国科学院建院70周年展览，我公司负责制作了展厅上墙内容UV，动态发光logo，立体字等。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_e9b3d3d8_205af2cb.jpg",
    "images": ["/manus-storage/image_1_e9b3d3d8_205af2cb.jpg", "/manus-storage/image_2_d1e0c6b2_04729102.jpg", "/manus-storage/image_3_231ef95c_cffaaee2.jpg", "/manus-storage/image_4_940c0405_49352692.jpg", "/manus-storage/image_5_5d7b839e_2b02af07.jpg", "/manus-storage/image_6_2c735c8c_118150a8.jpg", "/manus-storage/image_7_687825f6_735a5dc6.jpg", "/manus-storage/image_8_56d69d5f_949398aa.jpg", "/manus-storage/image_9_5f8331f5_c418c1ce.jpg", "/manus-storage/image_10_e4d8f434_215a59d7.jpg", "/manus-storage/image_11_4ae74665_ba212337.jpg", "/manus-storage/image_12_5acb4f03_157f30a2.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "110",
    "title": "重庆工业博物馆---主题装置 《工业星火》",
    "category": "博物馆",
    "year": "2024年",
    "province": "北京",
    "description": "重庆工业博物馆主题装置《工业星火》，强化工业元素、工业精神、文化及信息内容，采用这种装置化的设计方式，营造视觉具身、听觉具身、动作具身的基本陈列表达。8米长5米宽的装置，在黑暗条件下，全部人力翻越300米沟壑并在6米的地方悬挂，克服种种困难，完成了此次工业星火的制作安装。",
    "tags": [
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "精细工艺",
      "金属结构",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_77972f0f_d75280a3.jpg",
    "images": ["/manus-storage/image_1_77972f0f_d75280a3.jpg", "/manus-storage/image_2_f6f79ef7_1d1300cb.jpg", "/manus-storage/image_3_1e94eef0_55ad2ae7.jpg", "/manus-storage/image_4_6937f2f7_0f5e3780.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "109",
    "title": "宜宾大型成就展布展---发光字",
    "category": "主题展览",
    "year": "2024年",
    "province": "北京",
    "description": "宜宾大型成就展布展中我公司承担发光字制作，在时间短的情况下，保质保量的完成了此次发光字制作。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_d5fb4ddf_14a290cb.jpg",
    "images": ["/manus-storage/image_1_d5fb4ddf_14a290cb.jpg", "/manus-storage/image_2_29d86ddd_20359bbb.jpg", "/manus-storage/image_3_4003860e_048d0589.jpg", "/manus-storage/image_4_4ad48990_641b1c4a.jpg", "/manus-storage/image_5_81dfc224_7eee36a7.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "107",
    "title": "金融街服务局---烤漆背发光字及铜拉丝字",
    "category": "标识导视",
    "year": "2024年",
    "province": "北京",
    "description": "金融街服务局---烤漆背发光字及铜拉丝字是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_3ed993be_d7586f8c.jpg",
    "images": ["/manus-storage/image_1_3ed993be_d7586f8c.jpg", "/manus-storage/image_2_781f41b7_67b7ed28.jpg", "/manus-storage/image_3_08552da1_380e9c60.jpg", "/manus-storage/image_4_f8b4585c_c3a3e493.jpg", "/manus-storage/image_5_71e6ff9b_f23b445f.jpg", "/manus-storage/image_6_d465573e_ea1bd866.jpg", "/manus-storage/image_7_d9607048_351f8d30.jpg", "/manus-storage/image_8_5a30da91_639137b2.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "106",
    "title": "中科电商谷课工场产教融合创新基地新校区室内外软装",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "室外整体视觉方案。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_38c2afe7_f01a5326.jpg",
    "images": ["/manus-storage/image_1_38c2afe7_f01a5326.jpg", "/manus-storage/image_2_cceb839f_0f887e28.jpg", "/manus-storage/image_3_6eedd46c_2f835c40.jpg", "/manus-storage/image_4_63add9c9_b055defc.jpg", "/manus-storage/image_5_21d5475b_de385e2c.jpg", "/manus-storage/image_6_bd8e791c_6f5cc25a.jpg", "/manus-storage/image_7_700a2abe_44a4bcd8.jpg", "/manus-storage/image_8_863bc250_bc845526.jpg", "/manus-storage/image_9_969a2cc1_7e4cd276.jpg", "/manus-storage/image_10_0c184633_e7afc34d.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "105",
    "title": "室内宣传栏",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "室内宣传栏是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_82acc734_33d9a85c.jpg",
    "images": ["/manus-storage/image_1_82acc734_33d9a85c.jpg", "/manus-storage/image_2_d7b72ecd_fbed3da2.jpg", "/manus-storage/image_3_461408ea_8e1565d1.jpg", "/manus-storage/image_4_19a6bb1c_fc286b12.jpg", "/manus-storage/image_5_1025ece5_489dc553.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "104",
    "title": "以太创服三周年--定制戒指 第二年",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "第二年为以太创服三周年为满三年的员工定制戒指，由衷地感谢3年来伙伴的挚真热情和用心的投入 感谢这一路的征途上有你。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_1d167485_e436969a.jpg",
    "images": ["/manus-storage/image_1_1d167485_e436969a.jpg", "/manus-storage/image_2_5dbf272e_e120e350.jpg", "/manus-storage/image_3_ea7dcdde_62003f81.jpg", "/manus-storage/image_4_bc97d734_ae05ce81.jpg", "/manus-storage/image_5_ec6c380b_88297a11.jpg", "/manus-storage/image_6_818c35fe_6eb1c75d.jpg", "/manus-storage/image_7_3950494e_ada7cf38.jpg", "/manus-storage/image_8_47f3ebb7_59c97cb9.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "103",
    "title": "室内节日装饰--城市管理委员会",
    "category": "装饰软装",
    "year": "2024年",
    "province": "北京",
    "description": "室内节日装饰--城市管理委员会是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "金属结构",
      "数实融合",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_afa845e1_310be11b.jpg",
    "images": ["/manus-storage/image_1_afa845e1_310be11b.jpg", "/manus-storage/image_2_f59f35af_4499ace7.jpg", "/manus-storage/image_3_dcca1135_938deadf.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "101",
    "title": "乐思来少儿编程,专注4-12岁少儿编程教育",
    "category": "综合服务",
    "year": "2024年",
    "province": "北京",
    "description": "乐思来少儿编程,专注4-12岁少儿编程教育是一个专业的项目，由东方和平承担综合服务工作。项目通过创新的设计理念和精细的制作工艺，为客户打造了专业的品牌形象。",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_013dfd9f_76e00900.jpg",
    "images": ["/manus-storage/image_1_013dfd9f_76e00900.jpg", "/manus-storage/image_2_7b23bf9a_114ea59c.jpg", "/manus-storage/image_3_c508fdf4_8561c315.jpg", "/manus-storage/image_4_a87a3588_d2abbc53.jpg", "/manus-storage/image_5_f1d324f9_e05efa82.jpg", "/manus-storage/image_6_af3d0bbb_c434f37b.jpg", "/manus-storage/image_7_b4a0324e_62596394.jpg", "/manus-storage/image_8_dc69494a_08c5f612.jpg", "/manus-storage/image_9_0674494d_35889fd1.jpg", "/manus-storage/image_10_f453e3ab_9fbeacc9.jpg", "/manus-storage/image_11_b424b77c_6f650d1c.jpg", "/manus-storage/image_12_b8ebf57c_ef4b37a9.jpg", "/manus-storage/image_13_533531b5_12f9118c.jpg", "/manus-storage/image_14_2912e930_3171d69c.jpg", "/manus-storage/image_15_91601d7c_39fe8e20.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "100",
    "title": "宁夏回族自治区成立60周年大型成就展",
    "category": "主题展览",
    "year": "2024年",
    "province": "北京",
    "description": "展览内容 展览分为八个主要部分，具体包括： 序：开篇介绍宁夏的发展历程。 经济发展：展示经济增长和产业发展。 民生保障：强调改善民生的政策和成果。 改革开放：回顾改革开放以来的重大变化。 生态建设：介绍生态保护和可持续发展措施。 民族团结：展示各民族和谐共处的成就。 全面从严治党：反映党的建设和反腐败斗争的成果。 展望未来：对宁夏未来发展的规划与愿景。 参观情况 展览吸引了大量观众，许多人在展区门前合影留念，表达对宁夏成就的自豪感。展览将持续到2018年11月20日，每天开放时间为9:00至12:00和14:00至17:00，节假日不闭馆。 重要嘉宾 中央代表团由汪洋率领，...",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_3ad3893e_91d7e464.jpg",
    "images": ["/manus-storage/image_1_3ad3893e_91d7e464.jpg", "/manus-storage/image_2_ec899f09_1a92f228.jpg", "/manus-storage/image_3_d8a34b6a_23ce27f7.jpg", "/manus-storage/image_4_9ecca735_80b6008c.jpg", "/manus-storage/image_5_45d88a53_499549c9.jpg", "/manus-storage/image_6_6c4533c6_58e298ff.jpg", "/manus-storage/image_7_2aa12c6e_d556df76.jpg", "/manus-storage/image_8_55ca16e0_a2b5a66f.jpg", "/manus-storage/image_9_fe0b1235_d82d1194.jpg", "/manus-storage/image_10_39742a22_4753cc74.jpg", "/manus-storage/image_11_ae4a5e7c_927296fe.jpg", "/manus-storage/image_12_02a12836_a289829a.jpg", "/manus-storage/image_13_7cdec128_2301a0a9.jpg", "/manus-storage/image_14_a9a9fef8_d4cdfa48.jpg", "/manus-storage/image_15_e024e8bb_a82fe5c0.jpg", "/manus-storage/image_16_bcfcda92_ceadc74a.jpg", "/manus-storage/image_17_da13cc68_739943c8.jpg", "/manus-storage/image_18_66ccfbae_2edac60e.jpg", "/manus-storage/image_19_0cdf4cdb_0c8749d3.jpg", "/manus-storage/image_20_2772b2af_271dcdea.jpg", "/manus-storage/image_21_fe198e97_ac7a10a3.jpg", "/manus-storage/image_22_3339a6b3_ab05cb36.jpg", "/manus-storage/image_23_614df48a_3ee7099b.jpg", "/manus-storage/image_24_f3919df9_2157cb3a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "112",
    "title": "圆梦双奥 共创未来—北京奥运博物馆 焕新亮相",
    "category": "专题展馆",
    "year": "2023年",
    "province": "北京",
    "description": "奥运博物馆作为集中展示奥林匹克精神与中国体育发展历程的重要文化空间，系统呈现奥林匹克运动的发展历史以及中国参与奥运事业的重要成果。 展馆通过实物展品、影像资料及互动体验装置，重点展示中国体育代表团在历届奥运会中的重要成绩与历史瞬间，体现体育精神与国家形象的融合。 该项目不仅承担文化展示功能，同时具备教育传播与公共文化服务属性。 作为专题博物馆类项目，本项目具有以下特征： 展览主题明确 展品类型多样（奖牌、器材、影像等） 互动体验需求强 观众参与度高 展陈表达需兼具文化性与体验性 因此，在展陈设计与施工过程中，需要实现体育精神表达、历史叙事与互动体验的有机融合。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_907dfd92_ecf56a85.jpg",
    "images": ["/manus-storage/image_1_907dfd92_ecf56a85.jpg", "/manus-storage/image_2_97a179fb_2b7f2c65.jpg", "/manus-storage/image_3_9b9b48e8_5bbfe917.jpg", "/manus-storage/image_4_74a4da42_bf39882b.jpg", "/manus-storage/image_5_8ea36568_5aad6981.jpg", "/manus-storage/image_6_d8ac73be_2c44be45.jpg", "/manus-storage/image_7_950e1792_01ddbb84.jpg", "/manus-storage/image_8_3fd5a0af_499ae52f.jpg", "/manus-storage/image_9_284d2146_986b495b.jpg", "/manus-storage/image_10_5fdfefcb_05a2988b.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "132",
    "title": "中央礼品文物管理中心博物馆",
    "category": "博物馆",
    "year": "2022年",
    "province": "北京",
    "description": "中央礼品文物管理中心博物馆于2022年2月22日正式对外开放，是国家级礼品文物收集、保管与研究机构。核心展览\"友好往来 命运与共——党和国家领导人外交活动礼品展\"展出670余件珍贵礼品，系统回顾新中国外交历程。建筑设计融合古都风韵与现代开放格局，采用方形重檐廊式构形。东方和平负责展馆精密展柜制作、金属标识系统及灯箱亮化工程，以博物馆级工艺标准保障珍贵外交礼品的完美呈现。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_1b519e33_6ffe2eea.jpg",
    "images": ["/manus-storage/image_1_1b519e33_6ffe2eea.jpg", "/manus-storage/image_2_eecc77a0_ea1a9cc6.jpg", "/manus-storage/image_3_25ec5545_d1a40cbf.jpg", "/manus-storage/image_4_5de8d98f_9fde309b.jpg", "/manus-storage/image_5_b4d4af27_340595ad.jpg", "/manus-storage/image_6_dd27112b_0f87a7d1.jpg", "/manus-storage/image_7_5d2a9d24_440933d7.jpg", "/manus-storage/image_8_72bd0dc2_1529ebba.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "121",
    "title": "新时代国防和军队建设成就展",
    "category": "主题展览",
    "year": "2022年",
    "province": "北京",
    "description": "“领航强军向复兴——新时代国防和军队建设成就展”在中国人民革命军事博物馆举办，系统展示党的十八大以来国防和军队建设取得的历史性成就与变革。 展览以新时代强军目标为核心，通过文物实物、图片资料、装备模型及多媒体展示，全面呈现人民军队在改革强军、科技强军及体系作战能力建设方面的发展成果。 据权威报道，展览共展出： 1400余件文物实物 630余张图片 90多型武器装备模型 并设置多个主题展区，系统反映新时代强军事业的发展脉络。 作为国家级主题展览项目，本项目具有以下特征： 展览规模大 专业内容体系复杂 装备与模型展示占比高 科技含量强 政治表达要求严格 因此，在展陈设计与实施过...",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_f330b2b9_dfe9c2b4.jpg",
    "images": ["/manus-storage/image_1_f330b2b9_dfe9c2b4.jpg", "/manus-storage/image_2_b71b882b_95e336a0.jpg", "/manus-storage/image_3_0312234e_ebe80a05.jpg", "/manus-storage/image_4_f28f51ec_39854482.jpg", "/manus-storage/image_5_8d00b5e3_25d81952.jpg", "/manus-storage/image_6_526edc6b_b8b5d9ba.jpg", "/manus-storage/image_7_ff55b047_0c4af540.jpg", "/manus-storage/image_8_01e9c266_edc01cea.jpg", "/manus-storage/image_9_851b3c47_b40bc343.jpg", "/manus-storage/image_10_2c550166_ce28c519.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "131",
    "title": "淮海战役纪念馆",
    "category": "纪念馆",
    "year": "2021年",
    "province": "江苏",
    "description": "淮海战役纪念馆于2021年7月1日完成基本陈列改造并正式开放，以\"人民的胜利\"为主题，展陈面积达12000平方米，展线长约1900米。展览展出珍贵文物2000余件、历史照片1000余张，运用14处艺术场景、4个沉浸式展项及多媒体技术，生动再现淮海战役的宏大历史。东方和平承接展馆大型艺术场景的金属结构制作与安装、沉浸式展项的LED亮化系统及智能控制集成，以精细工艺还原战役历史的震撼现场感。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装",
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_2a2a8c86_ce7958a8.jpg",
    "images": ["/manus-storage/image_1_2a2a8c86_ce7958a8.jpg", "/manus-storage/image_2_2f951274_e313ce83.jpg", "/manus-storage/image_3_1af87c97_48fe55fe.jpg", "/manus-storage/image_4_b41013fb_7c33bc06.jpg", "/manus-storage/image_5_8b0ec4cf_afb238b7.jpg", "/manus-storage/image_6_dd55d045_07d54c76.jpg", "/manus-storage/image_7_79874f8a_324bdabc.jpg", "/manus-storage/image_8_c7d2576d_a8b6755c.jpg", "/manus-storage/image_9_57f15d1e_5dadb1b8.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "128",
    "title": "中国共产党历史展览馆",
    "category": "纪念馆",
    "year": "2021年",
    "province": "北京",
    "description": "中国共产党历史展览馆是系统展示中国共产党百年奋斗历程的重要国家级展馆，是开展党史学习教育和爱国主义教育的重要基地。 基本陈列以中国共产党成立以来的历史进程为主线，通过丰富的文物、图片、影像资料及场景复原，全面呈现党团结带领中国人民实现民族独立、人民解放以及国家富强的伟大历程。 展览内容体系宏大、政治属性突出、教育功能显著，是新时代国家级主题展览的重要代表。 作为国家级重大主题展陈项目，本项目具有以下特征： 历史跨度长 内容体系庞大 文物与史料等级高 政治表达要求严格 展陈表达需庄重权威 因此，在展陈设计与实施过程中，需要实现宏大历史叙事、文物展示与空间表达的高度统一。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_8325fd8b_177453d8.jpg",
    "images": ["/manus-storage/image_1_8325fd8b_177453d8.jpg", "/manus-storage/image_2_f49c90b1_fde1269c.jpg", "/manus-storage/image_3_59ac6f8e_823d405f.jpg", "/manus-storage/image_4_2b7719b5_e93d3c98.jpg", "/manus-storage/image_5_b9215bf7_e88a5b34.jpg", "/manus-storage/image_6_17c8dbfa_df1514e4.jpg", "/manus-storage/image_7_f387e5ca_040809cd.jpg", "/manus-storage/image_8_51db0e03_bbf57d79.jpg", "/manus-storage/image_9_12efbfac_a959cdaa.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "9",
    "title": "德聚溢芳",
    "category": "商业空间",
    "year": "2020年",
    "province": "北京",
    "description": "《德聚溢芳》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个专业的企业标识导向系统项目，通过系统的标识设计和导向规划，优化了用户的空间体验。项目采用了高质量的材料和精细的制作工艺，确保了标识的耐久性和视觉效果。标识系统包括室内外标识、楼层导向、功能区标识等多个部分，形成了完整的导向体系。",
    "tags": [
      "店面装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_3c158206_d2d718b5.jpg",
    "images": ["/manus-storage/image_1_3c158206_d2d718b5.jpg", "/manus-storage/image_2_c1254952_8b7ae5c0.jpg", "/manus-storage/image_3_89643225_67bdd8c5.jpg", "/manus-storage/image_4_a533abb3_115382b1.jpg", "/manus-storage/image_5_aea5b6cd_d79d981c.jpg", "/manus-storage/image_6_52901624_48c9f0a9.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "7",
    "title": "北大青鸟",
    "category": "标识导视",
    "year": "2020年",
    "province": "北京",
    "description": "《北大青鸟》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个重要的教育培训机构形象设计项目，通过创新的设计理念，为教育机构打造了专业的品牌形象。项目包括标识、装饰、展示区等等多个部分，充分体现了教育机构的文化内涵和教学理念。通过统一的设计风格和规范的执行，强化了教育机构的品牌认知和市场竞争力。",
    "tags": [
      "展陈设计",
      "企业装饰",
      "标识制作"
    ],
    "technologies": [
      "金属结构",
      "智能控制",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_4eb265ca_4b06f931.jpg",
    "images": ["/manus-storage/image_1_4eb265ca_4b06f931.jpg", "/manus-storage/image_2_addb692c_cc452132.jpg", "/manus-storage/image_3_554e06d1_1dad33b7.jpg", "/manus-storage/image_4_89900762_54fdd0fa.jpg", "/manus-storage/image_5_fba85db1_6efee1e7.jpg", "/manus-storage/image_6_78f4c864_7d1ed1ae.jpg", "/manus-storage/image_7_578db72f_aa0cb531.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "29",
    "title": "腾讯大会",
    "category": "活动搭建",
    "year": "2020年",
    "province": "北京",
    "description": "《腾讯大会》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目充分运用了现代展陈设计理念，通过精心的空间规划和创意的视觉表现，为观众呈现了一个高质量的展示空间。项目团队在设计过程中充分考虑了观众的参观体验，优化了参观流线和视觉效果。通过采用先进的制作工艺和高质量的材料，确保了项目的品质和耐久性。该项目是一个重要的企业活动活动，通过精心的舞台设计和活动策划，充分展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节，采用了先进的视听技术和创意的舞台设计。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。活动运用了大量的多...",
    "tags": [
      "舞台搭建",
      "多媒体技术",
      "展陈设计",
      "企业装饰"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_c81d3605_01a959b4.jpg",
    "images": ["/manus-storage/image_1_c81d3605_01a959b4.jpg", "/manus-storage/image_2_24eefee6_9448f4c0.jpg", "/manus-storage/image_3_ed4a009f_8a59b753.jpg", "/manus-storage/image_4_4c482b72_caf95124.jpg", "/manus-storage/image_5_7c4c0115_efc41a6e.jpg", "/manus-storage/image_6_d804b963_a43acf67.jpg", "/manus-storage/image_7_48e70e29_ed1477dd.jpg", "/manus-storage/image_8_baa5e731_a0f02591.jpg", "/manus-storage/image_9_156bd312_761da4bc.jpg", "/manus-storage/image_10_cff03071_b6bad188.jpg", "/manus-storage/image_11_e3511ce5_76fceca8.jpg", "/manus-storage/image_12_57aa5e94_71da495c.jpg", "/manus-storage/image_13_9cae7e5e_dab43281.jpg", "/manus-storage/image_14_b9767dc8_9d59a07b.jpg", "/manus-storage/image_15_9134705b_3f762d46.jpg", "/manus-storage/image_16_c64860d9_54f64045.jpg", "/manus-storage/image_17_50a06bca_af04bff1.jpg", "/manus-storage/image_18_0a692fa1_c512bda9.jpg", "/manus-storage/image_19_20c18e6f_74425eec.jpg", "/manus-storage/image_20_482f2add_6bf1ac1c.jpg", "/manus-storage/image_21_4a0e460d_0ac49a9f.jpg", "/manus-storage/image_22_7ceb2d36_121ab602.jpg", "/manus-storage/image_23_9c22e6fe_8abb4108.jpg", "/manus-storage/image_24_02c8baec_4690000a.jpg", "/manus-storage/image_25_dad1c886_d8710445.jpg", "/manus-storage/image_26_c28a2d75_3e31a8cc.jpg", "/manus-storage/image_27_698115ec_2cab9845.jpg", "/manus-storage/image_28_5815774c_829bea88.jpg", "/manus-storage/image_29_392c6ab4_49142599.jpg", "/manus-storage/image_30_60a74357_0191ebfe.jpg", "/manus-storage/image_31_449a13c0_7ec4bce9.jpg", "/manus-storage/image_32_b0d7759d_8207d420.jpg", "/manus-storage/image_33_9ad58d1a_cab613c4.jpg", "/manus-storage/image_34_4e29bbac_cd0cdf86.jpg", "/manus-storage/image_35_0645b183_7e8c1fde.jpg", "/manus-storage/image_36_d7d87a44_62ab8751.jpg", "/manus-storage/image_37_6c72a11c_62d9d373.jpg", "/manus-storage/image_38_598a8acc_403ca787.jpg", "/manus-storage/image_39_758e1afb_8b308a54.jpg", "/manus-storage/image_40_a798d48c_55c38518.jpg", "/manus-storage/image_41_057a9fb9_37e82d5a.jpg", "/manus-storage/image_42_2336fb1e_46c05ca1.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "28",
    "title": "2013神州数码大会",
    "category": "活动搭建",
    "year": "2020年",
    "province": "北京",
    "description": "《2013神州数码大会》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目充分运用了现代展陈设计理念，通过精心的空间规划和创意的视觉表现，为观众呈现了一个高质量的展示空间。项目团队在设计过程中充分考虑了观众的参观体验，优化了参观流线和视觉效果。通过采用先进的制作工艺和高质量的材料，确保了项目的品质和耐久性。该项目是一个重要的企业活动活动，通过精心的舞台设计和活动策划，充分展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节，采用了先进的视听技术和创意的舞台设计。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。活动运...",
    "tags": [
      "舞台搭建",
      "多媒体技术",
      "展陈设计",
      "企业装饰"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_a71e7bc1_70ce7319.jpg",
    "images": ["/manus-storage/image_1_a71e7bc1_70ce7319.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "27",
    "title": "民生金融租凭4周年",
    "category": "活动搭建",
    "year": "2020年",
    "province": "北京",
    "description": "《民生金融租凭4周年》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目充分运用了现代展陈设计理念，通过精心的空间规划和创意的视觉表现，为观众呈现了一个高质量的展示空间。项目团队在设计过程中充分考虑了观众的参观体验，优化了参观流线和视觉效果。通过采用先进的制作工艺和高质量的材料，确保了项目的品质和耐久性。该项目是一个重要的企业活动活动，通过精心的舞台设计和活动策划，充分展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节，采用了先进的视听技术和创意的舞台设计。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。活动运用...",
    "tags": [
      "展陈设计",
      "舞台搭建",
      "企业装饰"
    ],
    "technologies": [
      "灯箱亮化",
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_9d86d7e0_ed77e13f.jpg",
    "images": ["/manus-storage/image_1_9d86d7e0_ed77e13f.jpg", "/manus-storage/image_2_6fccfdc4_9fb61412.jpg", "/manus-storage/image_3_3f73cdc3_2bfddcf0.jpg", "/manus-storage/image_4_a41cd0f5_b06811eb.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "26",
    "title": "机核网四周年",
    "category": "活动搭建",
    "year": "2020年",
    "province": "北京",
    "description": "《机核网四周年》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目充分运用了现代展陈设计理念，通过精心的空间规划和创意的视觉表现，为观众呈现了一个高质量的展示空间。项目团队在设计过程中充分考虑了观众的参观体验，优化了参观流线和视觉效果。通过采用先进的制作工艺和高质量的材料，确保了项目的品质和耐久性。该项目是一个重要的企业活动活动，通过精心的舞台设计和活动策划，充分展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节，采用了先进的视听技术和创意的舞台设计。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。活...",
    "tags": [
      "展陈设计",
      "舞台搭建",
      "企业装饰"
    ],
    "technologies": [
      "金属结构",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_15f1d5e6_11f9c88c.jpg",
    "images": ["/manus-storage/image_1_15f1d5e6_11f9c88c.jpg", "/manus-storage/image_2_1aece6e0_593939b7.jpg", "/manus-storage/image_3_02c6f454_4a233dd5.jpg", "/manus-storage/image_4_8928cbaa_e0c39548.jpg", "/manus-storage/image_5_82f91fbc_5ba2cbdc.jpg", "/manus-storage/image_6_9f20e22d_6f3d0988.jpg", "/manus-storage/image_7_543d81ad_07c61fd0.jpg", "/manus-storage/image_8_855e30dd_74b3fc70.jpg", "/manus-storage/image_9_3a3211d8_0cecb265.jpg", "/manus-storage/image_10_c59c346c_46ac3f57.jpg", "/manus-storage/image_11_8e3694d1_23e8cc68.jpg", "/manus-storage/image_12_e54424d7_308f01c1.jpg", "/manus-storage/image_13_991855d3_c4a26a7d.jpg", "/manus-storage/image_14_9c5df473_621ee20c.jpg", "/manus-storage/image_15_acdeced5_33840031.jpg", "/manus-storage/image_16_ce7355a3_4f1073ea.jpg", "/manus-storage/image_17_ec34b0a5_6f7106e3.jpg", "/manus-storage/image_18_1dd99843_608dc59e.jpg", "/manus-storage/image_19_ab700c5a_58ec1eed.jpg", "/manus-storage/image_20_cdf37c10_8e047ec1.jpg", "/manus-storage/image_21_f3aadd50_0879eb9e.jpg", "/manus-storage/image_22_2a73c50f_7cfc1970.jpg", "/manus-storage/image_23_93cddb9a_a1b42a64.jpg", "/manus-storage/image_24_605c2013_68bee38c.jpg", "/manus-storage/image_25_6c94ceb8_bbc3740e.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "24",
    "title": "王府井名表店门头",
    "category": "商业空间",
    "year": "2020年",
    "province": "北京",
    "description": "《王府井名表店门头》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个创意的商业空间设计项目，通过独特的空间规划和装饰设计，打造了一个充满吸引力的消费环境。项目充分融合了品牌理念和现代设计元素，通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。空间设计充分考虑了顾客的购物体验，优化了参访流线和视觉效果。项目运用了创意的装饰手段和多媒体技术，提升了空间的视觉冲击力和品牌传达效果。通过精细的施工和专业的维护，确保了空间的品质和舒适度。商业空间的设计充分融合了品牌理念和消费者心理学。通过精心的色彩搭配、材料选择和灯光设计，营造出独...",
    "tags": [
      "标识制作",
      "店面装饰",
      "设计制作"
    ],
    "technologies": [
      "精细工艺",
      "金属结构",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_6ff55375_36403373.jpg",
    "images": ["/manus-storage/image_1_6ff55375_36403373.jpg", "/manus-storage/image_2_04c7d5b1_fd77afdb.jpg", "/manus-storage/image_3_f600f597_c88f3490.jpg", "/manus-storage/image_4_6285e5a2_a1d36882.jpg", "/manus-storage/image_5_79cd3297_10a64db9.jpg", "/manus-storage/image_6_6d1f70e6_f7e1d62b.jpg", "/manus-storage/image_7_b03765d5_b7184066.jpg", "/manus-storage/image_8_a6ab611d_5906cccb.jpg", "/manus-storage/image_9_fe90861f_fb058e0a.jpg", "/manus-storage/image_10_568d88f8_1647ed61.jpg", "/manus-storage/image_11_70fd4fbd_88c9ed39.jpg", "/manus-storage/image_12_4f1191f0_debde8a8.jpg", "/manus-storage/image_13_56fa7425_d1b10dc0.jpg", "/manus-storage/image_14_95e6701d_1a50ed9e.jpg", "/manus-storage/image_15_ca71d3f6_d39bca6e.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "22",
    "title": "跨界融合菜",
    "category": "商业空间",
    "year": "2020年",
    "province": "北京",
    "description": "《跨界融合菜》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个创意的商业空间设计项目，通过独特的空间规划和装饰设计，打造了一个充满吸引力的消费环境。项目充分融合了品牌理念和现代设计元素，通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。空间设计充分考虑了顾客的购物体验，优化了参访流线和视觉效果。项目运用了创意的装饰手段和多媒体技术，提升了空间的视觉冲击力和品牌传达效果。通过精细的施工和专业的维护，确保了空间的品质和舒适度。商业空间的设计充分融合了品牌理念和消费者心理学。通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。空间...",
    "tags": [
      "店面装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "金属结构",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_41661540_fbfdf9a2.jpg",
    "images": ["/manus-storage/image_1_41661540_fbfdf9a2.jpg", "/manus-storage/image_2_c3c98008_8da0897a.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "21",
    "title": "德国威勒北京",
    "category": "企业展厅",
    "year": "2020年",
    "province": "北京",
    "description": "《德国威勒北京》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个创意的商业空间设计项目，通过独特的空间规划和装饰设计，打造了一个充满吸引力的消费环境。项目充分融合了品牌理念和现代设计元素，通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。空间设计充分考虑了顾客的购物体验，优化了参访流线和视觉效果。项目运用了创意的装饰手段和多媒体技术，提升了空间的视觉冲击力和品牌传达效果。通过精细的施工和专业的维护，确保了空间的品质和舒适度。商业空间的设计充分融合了品牌理念和消费者心理学。通过精心的色彩搭配、材料选择和灯光设计，营造出独特的...",
    "tags": [
      "企业装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_ff9c7b6e_131c3a0d.jpg",
    "images": ["/manus-storage/image_1_ff9c7b6e_131c3a0d.jpg", "/manus-storage/image_2_a2316fc0_cf3921fb.jpg", "/manus-storage/image_3_6a53d91c_7d60e3e8.jpg", "/manus-storage/image_4_e434f1c2_d1a3ff29.jpg", "/manus-storage/image_5_bac705f3_5cf00d17.jpg", "/manus-storage/image_6_1e23a6c3_40a21970.jpg", "/manus-storage/image_7_e4c97c59_4e708ff2.jpg", "/manus-storage/image_8_41aef293_195d8369.jpg", "/manus-storage/image_9_a2a7948b_b6bae56f.jpg", "/manus-storage/image_10_97e2ae04_fcd0ffbb.jpg", "/manus-storage/image_11_c0abf459_27e297ab.jpg", "/manus-storage/image_12_76c4855a_b993dbe0.jpg", "/manus-storage/image_13_8cd5e0c5_1e626b0c.jpg", "/manus-storage/image_14_5e4c2810_dce32e84.jpg", "/manus-storage/image_15_886aa16a_c7d42e1a.jpg", "/manus-storage/image_16_5e7a5931_6506053a.jpg", "/manus-storage/image_17_378bc40a_e68fa36c.jpg", "/manus-storage/image_18_dd19fff9_c204c55e.jpg", "/manus-storage/image_19_3a36fcb9_cdf7664d.jpg", "/manus-storage/image_20_87cd12a7_77a2ae16.jpg", "/manus-storage/image_21_c80580da_2f17390d.jpg", "/manus-storage/image_22_135cb7cb_2dbdebe9.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "19",
    "title": "光华路五号导视系统",
    "category": "标识导视",
    "year": "2020年",
    "province": "北京",
    "description": "《光华路五号导视系统》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个专业的企业标识导向系统项目，通过系统的标识设计和导向规划，优化了用户的空间体验。项目采用了高质量的材料和精细的制作工艺，确保了标识的耐久性和视觉效果。标识系统包括室内外标识、楼层导向、功能区标识等多个部分，形成了完整的导向体系。通过统一的设计风格和规范的标准化执行，强化了企业的专业形象和品牌认知。项目充分考虑了用户的参访流线和视觉舒适度，提升了整体的空间质感和用户体验。标识系统的设计充分考虑了用户的使用习惯和视觉需求。通过统一的设计语言和规范的执行标准，确保了整个标...",
    "tags": [
      "标识制作",
      "导向系统",
      "空间规划"
    ],
    "technologies": [
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_a4916ed1_4a6b9ab9.jpg",
    "images": ["/manus-storage/image_1_a4916ed1_4a6b9ab9.jpg", "/manus-storage/image_2_5aafe0f5_2fea9858.jpg", "/manus-storage/image_3_8bbd063e_c05cb2e0.jpg", "/manus-storage/image_4_72e742cc_c12f855a.jpg", "/manus-storage/image_5_52794f7c_6242da5e.jpg", "/manus-storage/image_6_cafdf6a4_dcceb87e.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "18",
    "title": "昌平养怡山庄指示系统",
    "category": "标识导视",
    "year": "2020年",
    "province": "北京",
    "description": "《昌平养怡山庄指示系统》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个专业的企业标识导向系统项目，通过系统的标识设计和导向规划，优化了用户的空间体验。项目采用了高质量的材料和精细的制作工艺，确保了标识的耐久性和视觉效果。标识系统包括室内外标识、楼层导向、功能区标识等多个部分，形成了完整的导向体系。通过统一的设计风格和规范的标准化执行，强化了企业的专业形象和品牌认知。项目充分考虑了用户的参访流线和视觉舒适度，提升了整体的空间质感和用户体验。标识系统的设计充分考虑了用户的使用习惯和视觉需求。通过统一的设计语言和规范的执行标准，确保了整个...",
    "tags": [
      "标识制作",
      "导向系统",
      "空间规划"
    ],
    "technologies": [
      "数实融合",
      "智能控制"
    ],
    "image": "/manus-storage/image_1_6974ab91_fbdbe25b.jpg",
    "images": ["/manus-storage/image_1_6974ab91_fbdbe25b.jpg", "/manus-storage/image_2_7c2a7e1c_0423c98a.jpg", "/manus-storage/image_3_a2762eec_b3c58604.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "17",
    "title": "西城动检所",
    "category": "企业展厅",
    "year": "2020年",
    "province": "北京",
    "description": "《西城动检所》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个重要的企业形象设计项目，通过创新的设计理念和精细的制作工艺，为企业打造了专业的品牌形象。项目包括形象墙、标识、装饰等等多个部分，形成了完整的企业形象体系。通过统一的设计语言和规范的执行标准，强化了企业的品牌认知和市场地位。项目充分体现了企业的文化内涵和发展理念，通过创意的视觉表现和高质量的制作，提升了企业的专业形象。通过系统的规划和执行，确保了企业形象的一致性和持久性。企业形象设计充分体现了企业的文化内涵和发展理念。通过创新的设计理念和精细的制作工艺，为企业打造了专业的品牌形象。项目通...",
    "tags": [
      "企业装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "灯箱亮化",
      "精细工艺",
      "金属结构"
    ],
    "image": "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80"
    ],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "130",
    "title": "延安革命纪念馆",
    "category": "纪念馆",
    "year": "2020年",
    "province": "陕西",
    "description": "延安革命纪念馆是集中展示中国共产党在延安时期革命历史的重要场馆，是弘扬延安精神、开展爱国主义教育的重要阵地。 2020年展陈提升项目围绕新时代传播需求，对原有展览体系进行系统优化，通过更新展陈内容与展示手段，强化历史叙事表达与观众体验。 展览以党中央在延安时期的革命实践为核心，全面呈现中国共产党在延安领导中国革命走向胜利的历史进程。 作为红色主题纪念馆项目，本项目具有以下特征： 历史内容权威性强 叙事体系完整 教育属性突出 观众群体广泛 展陈表达需庄重严谨 在此背景下，展陈设计与实施需实现历史真实还原、精神内涵表达与现代展示手段的融合统一。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_ac9d6fa5_5bd06114.jpg",
    "images": ["/manus-storage/image_1_ac9d6fa5_5bd06114.jpg", "/manus-storage/image_2_62f9f387_4213821a.jpg", "/manus-storage/image_3_0712da3f_43041e25.jpg", "/manus-storage/image_4_7545c970_0adf5527.jpg", "/manus-storage/image_5_e7883001_0ff75c9b.jpg", "/manus-storage/image_6_d24ae6df_1364b5a7.jpg", "/manus-storage/image_7_29dd2827_9e8e095e.jpg", "/manus-storage/image_8_6bc6c86d_c8217403.jpg", "/manus-storage/image_9_11218583_20766073.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "13",
    "title": "张家口新华书店",
    "category": "商业空间",
    "year": "2020年",
    "province": "北京",
    "description": "《张家口新华书店》项目通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个创意的商业空间设计项目，通过独特的空间规划和装饰设计，打造了一个充满吸引力的消费环境。项目充分融合了品牌理念和现代设计元素，通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。空间设计充分考虑了顾客的购物体验，优化了参访流线和视觉效果。项目运用了创意的装饰手段和多媒体技术，提升了空间的视觉冲击力和品牌传达效果。通过精细的施工和专业的维护，确保了空间的品质和舒适度。商业空间的设计充分融合了品牌理念和消费者心理学。通过精心的色彩搭配、材料选择和灯光设计，营造出独特的品牌氛围。...",
    "tags": [
      "店面装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "灯箱亮化",
      "金属结构",
      "精细工艺"
    ],
    "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    "images": [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"
    ],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "10",
    "title": "丰科建集团",
    "category": "企业展厅",
    "year": "2020年",
    "province": "北京",
    "description": "《丰科建集团》项目，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个重要的企业形象设计项目，通过创新的设计理念和精细的制作工艺，为企业打造了专业的品牌形象。项目包括形象墙、标识、装饰等等多个部分，形成了完整的企业形象体系。通过统一的设计语言和规范的执行标准，强化了企业的品牌认知和市场地位。",
    "tags": [
      "展陈设计",
      "企业装饰",
      "标识制作",
      "综合服务"
    ],
    "technologies": [
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_b505ad23_0794a51a.jpg",
    "images": ["/manus-storage/image_1_b505ad23_0794a51a.jpg", "/manus-storage/image_2_bd7f64c3_ba32fedb.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "75",
    "title": "庆祝中国人民解放军建军90周年主题展览 军博艺术装置",
    "category": "主题展览",
    "year": "2019年10月",
    "province": "北京",
    "description": "项目类别：国家大型展览活动 项目时间：2019年10月 项目地点：北京军事博物馆",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "精细工艺",
      "智能控制",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_36fda111_70df6df7.jpg",
    "images": ["/manus-storage/image_1_36fda111_70df6df7.jpg", "/manus-storage/image_2_d7cb0359_1cb949b7.jpg", "/manus-storage/image_3_e213c71d_400ae21b.jpg", "/manus-storage/image_4_18660157_d953d465.jpg", "/manus-storage/image_5_be5968b2_640e88ea.jpg", "/manus-storage/image_6_b507cd62_a162ecac.jpg", "/manus-storage/image_7_33490712_43440bf9.jpg", "/manus-storage/image_8_636c5d74_021b093e.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "116",
    "title": "北京大兴国际机场全国爱国主义教育示范基地基本陈列展览",
    "category": "专题展馆",
    "year": "2019年",
    "province": "北京",
    "description": "“凤凰展翅逐梦蓝天”基本展览依托北京大兴国际机场建设背景打造，集中展示我国重大基础设施建设成就与民航事业发展历程。 作为新时代国家重大工程的重要展示窗口，该展览以大兴机场建设为核心，通过系统化展陈方式，呈现中国工程建设能力、科技水平以及国家综合实力的显著提升。 该项目不仅服务于机场公共空间展示，同时承担爱国主义教育与国家形象传播功能。 作为公共空间嵌入式展览项目，本项目具有以下特征： 展示空间与机场运营空间融合 观众来源复杂（旅客 + 专业参观） 信息表达需简洁高效 展陈需兼顾通行与停留 展示内容具有强烈国家叙事属性 在此背景下，展陈设计与施工需在公共空间秩序、展示表达与运营安全之间实现平衡。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_47990e6d_1f1c2f1d.jpg",
    "images": ["/manus-storage/image_1_47990e6d_1f1c2f1d.jpg", "/manus-storage/image_2_e6003c21_51aeb42c.jpg", "/manus-storage/image_3_04638f97_c463ecce.jpg", "/manus-storage/image_4_c3dbf130_25206862.jpg", "/manus-storage/image_5_5b2fd9ad_ccfe146b.jpg", "/manus-storage/image_6_389acd78_ae5d7b00.jpg", "/manus-storage/image_7_825b9bf4_559ac211.jpg", "/manus-storage/image_8_cbf94978_4435ecb5.jpg", "/manus-storage/image_9_3ec6bb96_d8722cca.jpg", "/manus-storage/image_10_6b13bd3b_dc1a9a44.jpg", "/manus-storage/image_11_22d7a0a0_23cbd3c9.jpg", "/manus-storage/image_12_6d698621_e580886e.jpg", "/manus-storage/image_13_b49ef327_d485225c.jpg", "/manus-storage/image_14_0b8f82d3_e4af5383.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "108",
    "title": "庆祝中华人民共和国成立70周年大型成就展",
    "category": "主题展览",
    "year": "2019年",
    "province": "北京",
    "description": "\"伟大历程 辉煌成就——庆祝中华人民共和国成立70周年大型成就展\"于2019年9月23日在北京展览馆开幕，由国务院新闻办主办。展览采用编年体和\"时光隧道\"布展方式，分五个部分系统回顾新中国70年伟大历程，展出面积逾万平方米，吸引数百万观众参观。东方和平承接展馆核心展区的大型金属结构制作、灯箱亮化系统及精密标识工程，以国家级交付标准确保展览的高质量呈现。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "制作工艺",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_6dc0bd6a_f46e6753.jpg",
    "images": ["/manus-storage/image_1_6dc0bd6a_f46e6753.jpg", "/manus-storage/image_2_d3137de0_06e9641e.jpg", "/manus-storage/image_3_f1b75565_aa693d57.jpg", "/manus-storage/image_4_59a463c6_3ec21503.jpg", "/manus-storage/image_5_0a0dc5cf_ad077eea.jpg", "/manus-storage/image_6_2eb8b5c7_5f3de875.jpg", "/manus-storage/image_7_3ab94631_d1f1316c.jpg", "/manus-storage/image_8_27965f14_6fa84689.jpg", "/manus-storage/image_9_ef8995a4_884e032b.jpg", "/manus-storage/image_10_992dc923_3867f00e.jpg", "/manus-storage/image_11_1352a7e5_c397676b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "102",
    "title": "“伟大的变革”庆祝改革开放40周年大型成就展",
    "category": "主题展览",
    "year": "2018年11月",
    "province": "北京",
    "description": "承担了《伟大的变革——庆祝改革开放40周年大型展览》第一、二、三展区的布展实施工作，通过实物模型、景观制作和场景还原等方式，将内容主题和形式设计完美融合。",
    "tags": [
      "施工安装"
    ],
    "technologies": [
      "精细工艺",
      "灯箱亮化"
    ],
    "image": "/manus-storage/image_1_4b450cee_f56fd7a0.jpg",
    "images": ["/manus-storage/image_1_4b450cee_f56fd7a0.jpg", "/manus-storage/image_2_cf76c96a_f8779dc7.jpg", "/manus-storage/image_3_2332d93e_ce3a9f1b.jpg", "/manus-storage/image_4_2768f70a_80537abb.jpg", "/manus-storage/image_5_56689000_52f0847a.jpg", "/manus-storage/image_6_febe8003_5ae702b1.jpg", "/manus-storage/image_7_176e96c4_ec543340.jpg", "/manus-storage/image_8_d7522b16_1b228e42.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "77",
    "title": "“砥砺奋进的五年”大型成就展在京开展 圆满完成布展任务",
    "category": "主题展览",
    "year": "2017年9月",
    "province": "北京",
    "description": "项目类别：国家大型展览活动 项目时间：2017年9月 项目地点：北京展览馆",
    "tags": [
      "综合服务"
    ],
    "technologies": [
      "灯箱亮化",
      "金属结构",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_fd077c02_6912a720.jpg",
    "images": ["/manus-storage/image_1_fd077c02_6912a720.jpg", "/manus-storage/image_2_4960533c_a433cdd6.jpg", "/manus-storage/image_3_315a449e_aef7797a.jpg", "/manus-storage/image_4_4ce843cb_5e665bcd.jpg", "/manus-storage/image_5_baa36149_37b32451.jpg", "/manus-storage/image_6_38c95e5f_c0fa8466.jpg", "/manus-storage/image_7_232849da_17a548c0.jpg", "/manus-storage/image_8_35630e37_c55a927c.jpg", "/manus-storage/image_9_25bee7ef_56296a28.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "15",
    "title": "威尔士健身",
    "category": "商业空间",
    "year": "2017年",
    "province": "北京",
    "description": "2017年，威尔士健身正式进军北京，首站落址长安街畔的英皇集团中心，成为品牌在京城的\"首张名片\"。本项目定位于高端的W Fitness系列，设计上突破传统健身房的粗犷风格，追求极致商务质感与现代简约美学。我们为其打造了完整的空间导视与标识系统，通过对材质精细度的严格把控、光影导向的巧思以及流线优化，实现了品牌视觉与核心商务地标空间的无缝融合。整个空间兼顾美学与功能性，注重顾客体验，从视觉舒适度到动线指引，每一处细节都体现高端品质。设计不仅强化了\"海派高端\"的品牌初印象，也提升了使用者的感官体验与品牌认同感。作为该项目的视觉系统与空间设计团队，我们见证了这一地标级健身空间从概念到落成的全过程。",
    "tags": [
      "标识制作",
      "楼顶大字",
      "快闪获客"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_438e3510_3c3e5e36.jpg",
    "images": ["/manus-storage/image_1_438e3510_3c3e5e36.jpg", "/manus-storage/image_2_8ae3fc24_117f590a.jpg", "/manus-storage/image_3_5d774c62_564d40d2.jpg", "/manus-storage/image_4_c196e83d_1eda7f80.jpg", "/manus-storage/image_5_c0c1028a_71055a8c.jpg", "/manus-storage/image_6_341b4842_6545cd4b.jpg", "/manus-storage/image_7_2ad2861c_32ece8a9.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "16",
    "title": "瑶琴",
    "category": "商业空间",
    "year": "2013年",
    "province": "北京",
    "description": "《瑶琴》项目，完成于2013。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个专业的企业标识导向系统项目，通过系统的标识设计和导向规划，优化了用户的空间体验。项目采用了高质量的材料和精细的制作工艺，确保了标识的耐久性和视觉效果。标识系统包括室内外标识、楼层导向、功能区标识等多个部分，形成了完整的导向体系。通过统一的设计风格和规范的标准化执行，强化了企业的专业形象和品牌认知。项目充分考虑了用户的参访流线和视觉舒适度，提升了整体的空间质感和用户体验。标识系统的设计充分考虑了用户的使用习惯和视觉需求。通过统一的设计语言和规范的执行标准，确保了整个标识系统的...",
    "tags": [
      "店面装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "智能控制",
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_023745ae_1726b9bb.jpg",
    "images": ["/manus-storage/image_1_023745ae_1726b9bb.jpg", "/manus-storage/image_2_bd7ee497_87ab93fe.jpg", "/manus-storage/image_3_5ba9288d_d8067677.jpg", "/manus-storage/image_4_d205b8bc_d5010032.jpg", "/manus-storage/image_5_0b7f40ee_ea735bba.jpg", "/manus-storage/image_6_10bf8795_10ec78ba.jpg", "/manus-storage/image_7_96e8d1ee_006dc80b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "6",
    "title": "一声所爱·大地飞歌  发布会启动仪式",
    "category": "活动搭建",
    "year": "2012年",
    "province": "北京",
    "description": "《一声所爱·大地飞歌  发布会启动仪式》项目，完成于2012，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个重要的企业活动活动，通过精心的舞台设计和活动策划，充分展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节，采用了先进的视听技术和创意的舞台设计。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "互动装置",
      "制作工艺",
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_3eb6b9a1_366c7de0.jpg",
    "images": ["/manus-storage/image_1_3eb6b9a1_366c7de0.jpg", "/manus-storage/image_2_ca4596fb_bc480a34.jpg", "/manus-storage/image_3_4eecf070_adab9713.jpg", "/manus-storage/image_4_dadb418b_b20b10fd.jpg", "/manus-storage/image_5_2b466e5c_99e03f4f.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "5",
    "title": "网罗新声代",
    "category": "活动搭建",
    "year": "2012年",
    "province": "北京",
    "description": "《网罗新声代》项目，完成于2012，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目充分运用了现代展陈设计理念，通过精心的空间规划和创意的视觉表现，为观众呈现了一个高质量的展示空间。项目团队在设计过程中充分考虑了观众的参观体验，优化了参观流线和视觉效果。通过采用先进的制作工艺和高质量的材料，确保了项目的品质和耐久性。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "企业装饰"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_c5fab963_8fa74c33.jpg",
    "images": ["/manus-storage/image_1_c5fab963_8fa74c33.jpg", "/manus-storage/image_2_2569e27b_df5e5836.jpg", "/manus-storage/image_3_d6274805_b5039b1d.jpg", "/manus-storage/image_4_de19cd3d_8ff050c4.jpg", "/manus-storage/image_5_cbbf320c_59c6419f.jpg", "/manus-storage/image_6_8ea8741b_0a0deb85.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "4",
    "title": "魔兽世界VGL中国音乐会",
    "category": "活动搭建",
    "year": "2012年",
    "province": "北京",
    "description": "第一届由 Video Games Live (VGL) 团队打造的《魔兽世界》专题音乐会于 2012年9月8日 在北京万事达中心（原五棵松体育馆）举行。这次演出在魔兽乐迷心中具有里程碑意义，主要看点包括：全球首演：现场首次公开演奏了当时即将上线的 5.0 版本《熊猫人之谜》极具中国风的配乐。重磅嘉宾：时任暴雪娱乐音频总监的 Russell Brower 亲临现场指挥，并在现场进行了互动。内容纯粹：这是 VGL 首次在中国举办单一游戏主题（魔兽世界专场）的交响音乐会，而非以往的综合游戏音乐回顾。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "互动装置",
      "制作工艺",
      "综合服务"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_2_7d726147_d2682e42.jpg",
    "images": ["/manus-storage/image_2_7d726147_d2682e42.jpg", "/manus-storage/image_3_eef161fb_284d13ae.jpg", "/manus-storage/image_4_8eb49cb9_0ddbed67.jpg", "/manus-storage/image_5_476ac044_63989506.jpg", "/manus-storage/image_6_2aebba54_7c171934.jpg", "/manus-storage/image_7_a31ba865_f759952d.jpg", "/manus-storage/image_7_0a79e26f_fc9e44a3.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "129",
    "title": "中国国家博物馆—复兴之路",
    "category": "博物馆",
    "year": "2011年（改陈开放）",
    "province": "北京",
    "description": "《复兴之路》是中国国家博物馆的重要基本陈列之一，系统展示中华民族从近代以来走向复兴的历史进程，是国家层面阐释中国发展道路的重要展览。 展览以近代以来中国社会发展为主线，通过大量珍贵文物、历史图片及影像资料，全面呈现中国从民族危机到实现国家独立、从探索发展到走向民族复兴的历史历程。 该展览具有鲜明的思想性、历史性与政治性，是面向公众开展爱国主义教育的重要载体。 作为国家级基本陈列项目，本项目具有以下特征： 历史跨度长 内容体系宏大 文物级别高 叙事逻辑要求严谨 展陈表达需庄重权威 在此背景下，展陈设计与实施需实现宏大历史叙事、文物展示与空间表达的高度统一。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "系统工程",
      "施工安装"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_1de8a5f1_3e8f928a.jpg",
    "images": ["/manus-storage/image_1_1de8a5f1_3e8f928a.jpg", "/manus-storage/image_2_019df9c0_92bf7bb4.jpg", "/manus-storage/image_3_e62005db_7eb784c5.jpg", "/manus-storage/image_4_2c9be866_b98c0142.jpg", "/manus-storage/image_5_a636c418_eb680743.jpg", "/manus-storage/image_6_ca226b3d_2feb0dbc.jpg", "/manus-storage/image_7_49ef498d_855d78b1.jpg", "/manus-storage/image_8_f8b1f63a_33270d83.jpg"],
    "isFeatured": true,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "20",
    "title": "北大青鸟APTECH中心（大兴校区）2011年度改造",
    "category": "标识导视",
    "year": "2011年",
    "province": "北京",
    "description": "2011年，针对北大青鸟大兴校区（北大公学校区）进行全面的视觉标识系统战略级重塑。本项目旨在通过环境视觉的标准化与职业化改造，将校区从\"传统校园感\"提升至\"准职场环境\"，为数千名IT受训学员营造专业化的实训氛围。",
    "tags": [
      "视觉标识系统设计",
      "环境视觉标准化改造",
      "品牌形象统一"
    ],
    "technologies": [
      "灯箱亮化",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_71b953f8_73a72141.jpg",
    "images": ["/manus-storage/image_1_71b953f8_73a72141.jpg", "/manus-storage/image_2_3348623b_09eced81.jpg", "/manus-storage/image_3_51465823_aa3f91f5.jpg", "/manus-storage/image_4_f80c6366_8dfa946e.jpg", "/manus-storage/image_5_0557f227_e82014e1.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "2",
    "title": "江苏银行北京分行——外立面视觉系统设计",
    "category": "标识导视",
    "year": "2010年",
    "province": "江苏",
    "description": "2010年4月，江苏银行北京分行正式挂牌成立，标志着这一知名地方法人银行正式进驻首都金融圈。在分行筹建期间，我们承担了其办公大楼及营业部整体外立面视觉系统的规划与实施。项目不仅要精准落地江苏银行全国统一的VI识别标准，更需结合北京分行作为区域总部的高规格定位，在城市公共界面中构建出兼具权威感与亲和力的金融视觉形象。",
    "tags": [
      "外立面视觉系统设计",
      "VI识别标准落地",
      "标识系统制作安装",
      "品牌视觉规范执行"
    ],
    "technologies": [
      "金属结构",
      "智能控制",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_bf57a106_0661001e.jpg",
    "images": ["/manus-storage/image_1_bf57a106_0661001e.jpg", "/manus-storage/image_2_3d759855_a6127b6c.jpg", "/manus-storage/image_3_a07c2e02_e1617412.jpg", "/manus-storage/image_4_823b0709_1b3c8c84.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "1",
    "title": "56音乐厨房",
    "category": "活动搭建",
    "year": "2010年",
    "province": "北京",
    "description": "56音乐厨房是一个创意文化空间项目，融合了音乐、美食和艺术元素，位于北京。项目由东方和平承担展陈设计、多媒体技术、企业装饰工作。空间通过独特的设计，打造了一个充满艺术气息的文化体验场所。展示区域采用了创新的展陈手段，将音乐元素与空间环境有机结合，营造出独特的文化氛围。项目运用了多媒体技术、装置艺术等手段，创造了沉浸式的艺术体验。通过精心的设计和施工，将品牌理念充分体现在空间中，提升了品牌的文化内涵和市场竞争力。",
    "tags": [
      "展陈设计",
      "多媒体技术",
      "企业装饰"
    ],
    "technologies": [
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_128d6c3c_86dc806e.jpg",
    "images": ["/manus-storage/image_1_128d6c3c_86dc806e.jpg", "/manus-storage/image_2_12ece001_73f95257.jpg", "/manus-storage/image_3_3cea661c_7b5843f1.jpg", "/manus-storage/image_4_6d31ab45_d48564d1.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "3",
    "title": "民生金融租凭4周年仪式",
    "category": "活动搭建",
    "year": "2008年",
    "province": "北京",
    "description": "民生金融租凭4周年庆典是一个重要的企业里程碑活动，位于北京。项目由东方和平承担舞台设计、多媒体展示、企业形象展示等工作。活动通过精心的舞台设计和活动策划，展现了企业的发展成就。项目包括舞台搭建、多媒体展示、企业形象展示等多个环节。采用了先进的视听技术和创意的舞台设计，营造了隆重而专业的活动氛围。通过系统的展示手段，充分呈现了企业的发展历程、核心业务和未来愿景。活动充分体现了企业的文化自信和发展信心，提升了企业的品牌形象和市场地位。",
    "tags": [
      "展陈设计",
      "舞台搭建",
      "多媒体技术"
    ],
    "technologies": [
      "数实融合",
      "精细工艺"
    ],
    "image": "/manus-storage/image_1_6fda02c8_e6d254c0.jpg",
    "images": ["/manus-storage/image_1_6fda02c8_e6d254c0.jpg", "/manus-storage/image_2_65d1d04d_3d48b1bc.jpg", "/manus-storage/image_3_212cbe3a_ed99cf9c.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "12",
    "title": "南锣鼓巷围巾店",
    "category": "商业空间",
    "year": "2008年",
    "province": "北京",
    "description": "絔丽围巾店位于历史悠久的南锣鼓巷，店铺通过独特的空间规划和精心的装饰设计，为顾客营造出充满吸引力的消费环境。整个空间设计充分体现品牌理念，并融入现代设计元素，使传统与时尚相得益彰。店内标识采用纯铜材质一体化设计，既彰显质感，又保持整体风格统一。通过精心挑选的色彩搭配、材料质感和灯光布局，营造出温暖而独特的购物氛围，使顾客在舒适的环境中体验品牌文化。店铺的动线设计合理，视觉焦点清晰，引导顾客自然地探索各类产品区域，同时增强品牌辨识度和顾客互动体验。整个设计不仅提升了店铺的美学价值，也为品牌塑造了独特的形象。",
    "tags": [
      "店面装饰",
      "标识制作",
      "空间设计"
    ],
    "technologies": [
      "灯箱亮化",
      "精细工艺",
      "数实融合"
    ],
    "image": "/manus-storage/image_1_9aa99bf4_f605e396.jpg",
    "images": ["/manus-storage/image_1_9aa99bf4_f605e396.jpg", "/manus-storage/image_2_17cc4f4f_defa5f9f.jpg", "/manus-storage/image_3_8b5ec962_b55410fc.jpg", "/manus-storage/image_4_59a8cc57_10ddf9a8.jpg", "/manus-storage/image_5_21cd4b43_136360f4.jpg", "/manus-storage/image_6_7f967469_223b0dbe.jpg", "/manus-storage/image_7_af1d3dde_aca61efa.jpg", "/manus-storage/image_8_50441c27_23f7dcf1.jpg", "/manus-storage/image_9_5bebd716_2bb789a5.jpg", "/manus-storage/image_10_558483f6_dd6c08a9.jpg", "/manus-storage/image_11_33e0d6a5_c84dbbc8.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  },
  {
    "id": "14",
    "title": "万古科技形象墙",
    "category": "企业展厅",
    "year": "1998年",
    "province": "北京",
    "description": "《万古科技形象墙》项目，完成于1998，位于北京。通过专业的展陈设计和多媒体技术，为观众呈现高质量的展览体验。该项目是一个重要的企业形象设计项目，通过创新的设计理念和精细的制作工艺，为企业打造了专业的品牌形象。项目包括形象墙、标识、装饰等等多个部分，形成了完整的企业形象体系。通过统一的设计语言和规范的执行标准，强化了企业的品牌认知和市场地位。项目充分体现了企业的文化内涵和发展理念，通过创意的视觉表现和高质量的制作，提升了企业的专业形象。通过系统的规划和执行，确保了企业形象的一致性和持久性。企业形象设计充分体现了企业的文化内涵和发展理念。通过创新的设计理念和精细的制作工艺，为...",
    "tags": [
      "标识制作",
      "企业装饰",
      "设计制作"
    ],
    "technologies": [
      "精细工艺",
      "金属结构"
    ],
    "image": "/manus-storage/image_1_73353aee_8a61dd35.jpg",
    "images": ["/manus-storage/image_1_73353aee_8a61dd35.jpg", "/manus-storage/image_2_e725618a_75426b2a.jpg", "/manus-storage/image_3_e676b7f4_0102ac2a.jpg", "/manus-storage/image_4_3c5dbbc8_c126b69a.jpg", "/manus-storage/image_5_cbb561d4_cfed834b.jpg"],
    "isFeatured": false,
    "details": [
      "高规格展陈工艺：严格遵循国家级展馆标准，结构件采用环保阻燃金属材料。",
      "多媒体互动体验：集成高稳定性智能控制系统，实现展厅多媒体设备的一键式管理。",
      "空间美学呈现：高显色性柔和灯光设计，最大程度还原展品与文物的原本质感。"
    ]
  }
];

  // 动态批量生成语义化 SEO Alt 标签
  return cases.map((item) => {
    // 主图语义化 Alt
    const techStr = item.technologies.join("、");
    const mainAlt = `${item.province}${item.title}实景效果图 - 东方和平${item.year}${item.category}展陈工程案例(${techStr}工艺落地)`;
    
    // 多图幻灯片语义化 Alts
    const slideAlts = (item.images || [item.image]).map((_, idx) => {
      if (idx === 0) return `${item.title}展厅入口实景 - 东方和平${item.province}${item.category}工艺落地`;
      if (idx === 1) return `${item.title}内部核心展陈空间与物理钢结构设计`;
      if (idx === 2) return `${item.title}高显色性多媒体灯光与数字化交互系统细节`;
      if (idx === 3) return `${item.title}隐蔽工程安全框架与精细金属工艺局部特写`;
      return `${item.title}展项细节效果图(${idx + 1})`;
    });

    return {
      ...item,
      imageAlt: mainAlt,
      imageAlts: slideAlts
    };
  });
};
