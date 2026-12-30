// 东方和平案例展示网站 数据常量 (由 all_cases_enhanced_updated.json 自动生成)

export interface CaseItem {
  id: string;
  title: string;
  category: "展馆展览" | "活动搭建" | "标识导视" | "空间设计" | "综合服务";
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
    "category": "展馆展览",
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
    "image": "/assets/cases/135/1.webp",
    "images": [
      "/assets/cases/135/1.webp",
      "/assets/cases/135/2.webp",
      "/assets/cases/135/3.webp",
      "/assets/cases/135/4.webp",
      "/assets/cases/135/5.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/134/1.webp",
    "images": [
      "/assets/cases/134/1.webp",
      "/assets/cases/134/2.webp",
      "/assets/cases/134/3.webp",
      "/assets/cases/134/4.webp",
      "/assets/cases/134/5.webp",
      "/assets/cases/134/6.webp",
      "/assets/cases/134/7.webp",
      "/assets/cases/134/8.webp",
      "/assets/cases/134/9.webp",
      "/assets/cases/134/10.webp",
      "/assets/cases/134/11.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/133/1.webp",
    "images": [
      "/assets/cases/133/1.webp",
      "/assets/cases/133/2.webp",
      "/assets/cases/133/3.webp",
      "/assets/cases/133/4.webp",
      "/assets/cases/133/5.webp",
      "/assets/cases/133/6.webp",
      "/assets/cases/133/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/113/1.webp",
    "images": [
      "/assets/cases/113/1.webp",
      "/assets/cases/113/2.webp",
      "/assets/cases/113/3.webp",
      "/assets/cases/113/4.webp",
      "/assets/cases/113/5.webp",
      "/assets/cases/113/6.webp",
      "/assets/cases/113/7.webp",
      "/assets/cases/113/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/111/1.webp",
    "images": [
      "/assets/cases/111/1.webp",
      "/assets/cases/111/2.webp",
      "/assets/cases/111/3.webp",
      "/assets/cases/111/4.webp",
      "/assets/cases/111/5.webp",
      "/assets/cases/111/6.webp",
      "/assets/cases/111/7.webp",
      "/assets/cases/111/8.webp",
      "/assets/cases/111/9.webp",
      "/assets/cases/111/10.webp",
      "/assets/cases/111/11.webp",
      "/assets/cases/111/12.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/112/1.webp",
    "images": [
      "/assets/cases/112/1.webp",
      "/assets/cases/112/2.webp",
      "/assets/cases/112/3.webp",
      "/assets/cases/112/4.webp",
      "/assets/cases/112/5.webp",
      "/assets/cases/112/6.webp",
      "/assets/cases/112/7.webp",
      "/assets/cases/112/8.webp",
      "/assets/cases/112/9.webp",
      "/assets/cases/112/10.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/128/1.webp",
    "images": [
      "/assets/cases/128/1.webp",
      "/assets/cases/128/2.webp",
      "/assets/cases/128/3.webp",
      "/assets/cases/128/4.webp",
      "/assets/cases/128/5.webp",
      "/assets/cases/128/6.webp",
      "/assets/cases/128/7.webp",
      "/assets/cases/128/8.webp",
      "/assets/cases/128/9.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/116/1.webp",
    "images": [
      "/assets/cases/116/1.webp",
      "/assets/cases/116/2.webp",
      "/assets/cases/116/3.webp",
      "/assets/cases/116/4.webp",
      "/assets/cases/116/5.webp",
      "/assets/cases/116/6.webp",
      "/assets/cases/116/7.webp",
      "/assets/cases/116/8.webp",
      "/assets/cases/116/9.webp",
      "/assets/cases/116/10.webp",
      "/assets/cases/116/11.webp",
      "/assets/cases/116/12.webp",
      "/assets/cases/116/13.webp",
      "/assets/cases/116/14.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/129/1.webp",
    "images": [
      "/assets/cases/129/1.webp",
      "/assets/cases/129/2.webp",
      "/assets/cases/129/3.webp",
      "/assets/cases/129/4.webp",
      "/assets/cases/129/5.webp",
      "/assets/cases/129/6.webp",
      "/assets/cases/129/7.webp",
      "/assets/cases/129/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/135/1.webp",
    "images": [
      "/assets/cases/135/1.webp",
      "/assets/cases/135/2.webp",
      "/assets/cases/135/3.webp",
      "/assets/cases/135/4.webp",
      "/assets/cases/135/5.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/134/1.webp",
    "images": [
      "/assets/cases/134/1.webp",
      "/assets/cases/134/2.webp",
      "/assets/cases/134/3.webp",
      "/assets/cases/134/4.webp",
      "/assets/cases/134/5.webp",
      "/assets/cases/134/6.webp",
      "/assets/cases/134/7.webp",
      "/assets/cases/134/8.webp",
      "/assets/cases/134/9.webp",
      "/assets/cases/134/10.webp",
      "/assets/cases/134/11.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/133/1.webp",
    "images": [
      "/assets/cases/133/1.webp",
      "/assets/cases/133/2.webp",
      "/assets/cases/133/3.webp",
      "/assets/cases/133/4.webp",
      "/assets/cases/133/5.webp",
      "/assets/cases/133/6.webp",
      "/assets/cases/133/7.webp"
    ],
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
    "image": "/assets/cases/99/1.webp",
    "images": [
      "/assets/cases/99/1.webp",
      "/assets/cases/99/2.webp",
      "/assets/cases/99/3.webp",
      "/assets/cases/99/4.webp"
    ],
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
    "image": "/assets/cases/98/1.webp",
    "images": [
      "/assets/cases/98/1.webp",
      "/assets/cases/98/2.webp",
      "/assets/cases/98/3.webp",
      "/assets/cases/98/4.webp",
      "/assets/cases/98/5.webp",
      "/assets/cases/98/6.webp",
      "/assets/cases/98/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/97/1.webp",
    "images": [
      "/assets/cases/97/1.webp",
      "/assets/cases/97/2.webp",
      "/assets/cases/97/3.webp",
      "/assets/cases/97/4.webp",
      "/assets/cases/97/5.webp",
      "/assets/cases/97/6.webp",
      "/assets/cases/97/7.webp"
    ],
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
    "image": "/assets/cases/95/1.webp",
    "images": [
      "/assets/cases/95/1.webp",
      "/assets/cases/95/2.webp",
      "/assets/cases/95/3.webp",
      "/assets/cases/95/4.webp",
      "/assets/cases/95/5.webp",
      "/assets/cases/95/6.webp"
    ],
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
    "image": "/assets/cases/94/1.webp",
    "images": [
      "/assets/cases/94/1.webp",
      "/assets/cases/94/2.webp",
      "/assets/cases/94/3.webp",
      "/assets/cases/94/4.webp",
      "/assets/cases/94/5.webp",
      "/assets/cases/94/6.webp"
    ],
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
    "image": "/assets/cases/93/1.webp",
    "images": [
      "/assets/cases/93/1.webp",
      "/assets/cases/93/2.webp",
      "/assets/cases/93/3.webp",
      "/assets/cases/93/4.webp",
      "/assets/cases/93/5.webp",
      "/assets/cases/93/6.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/92/1.webp",
    "images": [
      "/assets/cases/92/1.webp",
      "/assets/cases/92/2.webp",
      "/assets/cases/92/3.webp",
      "/assets/cases/92/4.webp",
      "/assets/cases/92/5.webp",
      "/assets/cases/92/6.webp"
    ],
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
    "image": "/assets/cases/91/1.webp",
    "images": [
      "/assets/cases/91/1.webp",
      "/assets/cases/91/2.webp",
      "/assets/cases/91/3.webp",
      "/assets/cases/91/4.webp",
      "/assets/cases/91/5.webp"
    ],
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
    "image": "/assets/cases/90/1.webp",
    "images": [
      "/assets/cases/90/1.webp",
      "/assets/cases/90/2.webp",
      "/assets/cases/90/3.webp",
      "/assets/cases/90/4.webp",
      "/assets/cases/90/5.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/87/1.webp",
    "images": [
      "/assets/cases/87/1.webp",
      "/assets/cases/87/2.webp",
      "/assets/cases/87/3.webp",
      "/assets/cases/87/4.webp",
      "/assets/cases/87/5.webp",
      "/assets/cases/87/6.webp",
      "/assets/cases/87/7.webp"
    ],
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
    "image": "/assets/cases/86/1.webp",
    "images": [
      "/assets/cases/86/1.webp",
      "/assets/cases/86/2.webp",
      "/assets/cases/86/3.webp",
      "/assets/cases/86/4.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/85/1.webp",
    "images": [
      "/assets/cases/85/1.webp",
      "/assets/cases/85/2.webp",
      "/assets/cases/85/3.webp",
      "/assets/cases/85/4.webp"
    ],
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
    "image": "/assets/cases/84/1.webp",
    "images": [
      "/assets/cases/84/1.webp",
      "/assets/cases/84/2.webp",
      "/assets/cases/84/3.webp",
      "/assets/cases/84/4.webp"
    ],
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
    "image": "/assets/cases/83/1.webp",
    "images": [
      "/assets/cases/83/1.webp",
      "/assets/cases/83/2.webp",
      "/assets/cases/83/3.webp",
      "/assets/cases/83/4.webp",
      "/assets/cases/83/5.webp"
    ],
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
    "image": "/assets/cases/82/1.webp",
    "images": [
      "/assets/cases/82/1.webp",
      "/assets/cases/82/2.webp",
      "/assets/cases/82/3.webp",
      "/assets/cases/82/4.webp"
    ],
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
    "image": "/assets/cases/81/1.webp",
    "images": [
      "/assets/cases/81/1.webp",
      "/assets/cases/81/2.webp",
      "/assets/cases/81/3.webp",
      "/assets/cases/81/4.webp",
      "/assets/cases/81/5.webp"
    ],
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
    "image": "/assets/cases/80/1.webp",
    "images": [
      "/assets/cases/80/1.webp",
      "/assets/cases/80/2.webp",
      "/assets/cases/80/3.webp",
      "/assets/cases/80/4.webp",
      "/assets/cases/80/5.webp",
      "/assets/cases/80/6.webp"
    ],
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
    "image": "/assets/cases/79/1.webp",
    "images": [
      "/assets/cases/79/1.webp",
      "/assets/cases/79/2.webp",
      "/assets/cases/79/3.webp",
      "/assets/cases/79/4.webp",
      "/assets/cases/79/5.webp",
      "/assets/cases/79/6.webp"
    ],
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
    "image": "/assets/cases/78/1.webp",
    "images": [
      "/assets/cases/78/1.webp",
      "/assets/cases/78/2.webp",
      "/assets/cases/78/3.webp",
      "/assets/cases/78/4.webp",
      "/assets/cases/78/5.webp",
      "/assets/cases/78/6.webp",
      "/assets/cases/78/7.webp",
      "/assets/cases/78/8.webp",
      "/assets/cases/78/9.webp",
      "/assets/cases/78/10.webp",
      "/assets/cases/78/11.webp",
      "/assets/cases/78/12.webp",
      "/assets/cases/78/13.webp",
      "/assets/cases/78/14.webp",
      "/assets/cases/78/15.webp",
      "/assets/cases/78/16.webp",
      "/assets/cases/78/17.webp",
      "/assets/cases/78/18.webp",
      "/assets/cases/78/19.webp",
      "/assets/cases/78/20.webp",
      "/assets/cases/78/21.webp",
      "/assets/cases/78/22.webp",
      "/assets/cases/78/23.webp",
      "/assets/cases/78/24.webp",
      "/assets/cases/78/25.webp",
      "/assets/cases/78/26.webp",
      "/assets/cases/78/27.webp",
      "/assets/cases/78/28.webp",
      "/assets/cases/78/29.webp",
      "/assets/cases/78/30.webp",
      "/assets/cases/78/31.webp",
      "/assets/cases/78/32.webp",
      "/assets/cases/78/33.webp",
      "/assets/cases/78/34.webp"
    ],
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
    "image": "/assets/cases/76/1.webp",
    "images": [
      "/assets/cases/76/1.webp",
      "/assets/cases/76/2.webp",
      "/assets/cases/76/3.webp",
      "/assets/cases/76/4.webp",
      "/assets/cases/76/5.webp",
      "/assets/cases/76/6.webp",
      "/assets/cases/76/7.webp",
      "/assets/cases/76/8.webp",
      "/assets/cases/76/9.webp",
      "/assets/cases/76/10.webp"
    ],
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
    "image": "/assets/cases/74/1.webp",
    "images": [
      "/assets/cases/74/1.webp",
      "/assets/cases/74/2.webp",
      "/assets/cases/74/3.webp",
      "/assets/cases/74/4.webp",
      "/assets/cases/74/5.webp",
      "/assets/cases/74/6.webp",
      "/assets/cases/74/7.webp",
      "/assets/cases/74/8.webp",
      "/assets/cases/74/9.webp",
      "/assets/cases/74/10.webp"
    ],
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
    "image": "/assets/cases/73/1.webp",
    "images": [
      "/assets/cases/73/1.webp",
      "/assets/cases/73/2.webp",
      "/assets/cases/73/3.webp",
      "/assets/cases/73/4.webp",
      "/assets/cases/73/5.webp",
      "/assets/cases/73/6.webp",
      "/assets/cases/73/7.webp",
      "/assets/cases/73/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/72/1.webp",
    "images": [
      "/assets/cases/72/1.webp",
      "/assets/cases/72/2.webp",
      "/assets/cases/72/3.webp",
      "/assets/cases/72/4.webp",
      "/assets/cases/72/5.webp",
      "/assets/cases/72/6.webp",
      "/assets/cases/72/7.webp",
      "/assets/cases/72/8.webp",
      "/assets/cases/72/9.webp",
      "/assets/cases/72/10.webp",
      "/assets/cases/72/11.webp",
      "/assets/cases/72/12.webp",
      "/assets/cases/72/13.webp",
      "/assets/cases/72/14.webp",
      "/assets/cases/72/15.webp",
      "/assets/cases/72/16.webp",
      "/assets/cases/72/17.webp",
      "/assets/cases/72/18.webp",
      "/assets/cases/72/19.webp",
      "/assets/cases/72/20.webp",
      "/assets/cases/72/21.webp",
      "/assets/cases/72/22.webp",
      "/assets/cases/72/23.webp",
      "/assets/cases/72/24.webp"
    ],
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
    "image": "/assets/cases/67/1.webp",
    "images": [
      "/assets/cases/67/1.webp",
      "/assets/cases/67/2.webp"
    ],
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
    "image": "/assets/cases/66/1.webp",
    "images": [
      "/assets/cases/66/1.webp",
      "/assets/cases/66/2.webp",
      "/assets/cases/66/3.webp",
      "/assets/cases/66/4.webp",
      "/assets/cases/66/5.webp",
      "/assets/cases/66/6.webp",
      "/assets/cases/66/7.webp",
      "/assets/cases/66/8.webp",
      "/assets/cases/66/9.webp",
      "/assets/cases/66/10.webp",
      "/assets/cases/66/11.webp",
      "/assets/cases/66/12.webp",
      "/assets/cases/66/13.webp",
      "/assets/cases/66/14.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/65/1.webp",
    "images": [
      "/assets/cases/65/1.webp",
      "/assets/cases/65/2.webp",
      "/assets/cases/65/3.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/64/1.webp",
    "images": [
      "/assets/cases/64/1.webp",
      "/assets/cases/64/2.webp",
      "/assets/cases/64/3.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/63/1.webp",
    "images": [
      "/assets/cases/63/1.webp",
      "/assets/cases/63/2.webp"
    ],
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
    "image": "/assets/cases/62/1.webp",
    "images": [
      "/assets/cases/62/1.webp",
      "/assets/cases/62/2.webp",
      "/assets/cases/62/3.webp",
      "/assets/cases/62/4.webp",
      "/assets/cases/62/5.webp",
      "/assets/cases/62/6.webp",
      "/assets/cases/62/7.webp",
      "/assets/cases/62/8.webp",
      "/assets/cases/62/9.webp",
      "/assets/cases/62/10.webp",
      "/assets/cases/62/11.webp"
    ],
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
    "image": "/assets/cases/61/1.webp",
    "images": [
      "/assets/cases/61/1.webp",
      "/assets/cases/61/2.webp",
      "/assets/cases/61/3.webp",
      "/assets/cases/61/4.webp",
      "/assets/cases/61/5.webp",
      "/assets/cases/61/6.webp",
      "/assets/cases/61/7.webp",
      "/assets/cases/61/8.webp",
      "/assets/cases/61/9.webp",
      "/assets/cases/61/10.webp",
      "/assets/cases/61/11.webp",
      "/assets/cases/61/12.webp"
    ],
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
    "image": "/assets/cases/60/1.webp",
    "images": [
      "/assets/cases/60/1.webp",
      "/assets/cases/60/2.webp",
      "/assets/cases/60/3.webp",
      "/assets/cases/60/4.webp",
      "/assets/cases/60/5.webp",
      "/assets/cases/60/6.webp"
    ],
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
    "image": "/assets/cases/59/1.webp",
    "images": [
      "/assets/cases/59/1.webp",
      "/assets/cases/59/2.webp",
      "/assets/cases/59/3.webp",
      "/assets/cases/59/4.webp",
      "/assets/cases/59/5.webp",
      "/assets/cases/59/6.webp"
    ],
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
    "image": "/assets/cases/58/1.webp",
    "images": [
      "/assets/cases/58/1.webp",
      "/assets/cases/58/2.webp",
      "/assets/cases/58/3.webp",
      "/assets/cases/58/4.webp",
      "/assets/cases/58/5.webp",
      "/assets/cases/58/6.webp"
    ],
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
    "image": "/assets/cases/57/1.webp",
    "images": [
      "/assets/cases/57/1.webp",
      "/assets/cases/57/2.webp",
      "/assets/cases/57/3.webp",
      "/assets/cases/57/4.webp",
      "/assets/cases/57/5.webp"
    ],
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
    "image": "/assets/cases/56/1.webp",
    "images": [
      "/assets/cases/56/1.webp",
      "/assets/cases/56/2.webp",
      "/assets/cases/56/3.webp",
      "/assets/cases/56/4.webp",
      "/assets/cases/56/5.webp"
    ],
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
    "image": "/assets/cases/55/1.webp",
    "images": [
      "/assets/cases/55/1.webp",
      "/assets/cases/55/2.webp",
      "/assets/cases/55/3.webp",
      "/assets/cases/55/4.webp",
      "/assets/cases/55/5.webp",
      "/assets/cases/55/6.webp"
    ],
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
    "image": "/assets/cases/54/1.webp",
    "images": [
      "/assets/cases/54/1.webp",
      "/assets/cases/54/2.webp",
      "/assets/cases/54/3.webp"
    ],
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
    "image": "/assets/cases/52/1.webp",
    "images": [
      "/assets/cases/52/1.webp",
      "/assets/cases/52/2.webp",
      "/assets/cases/52/3.webp",
      "/assets/cases/52/4.webp"
    ],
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
    "image": "/assets/cases/43/1.webp",
    "images": [
      "/assets/cases/43/1.webp",
      "/assets/cases/43/2.webp"
    ],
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
    "image": "/assets/cases/42/1.webp",
    "images": [
      "/assets/cases/42/1.webp"
    ],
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
    "image": "/assets/cases/41/1.webp",
    "images": [
      "/assets/cases/41/1.webp",
      "/assets/cases/41/2.webp",
      "/assets/cases/41/3.webp",
      "/assets/cases/41/4.webp",
      "/assets/cases/41/5.webp",
      "/assets/cases/41/6.webp"
    ],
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
    "image": "/assets/cases/40/1.webp",
    "images": [
      "/assets/cases/40/1.webp",
      "/assets/cases/40/2.webp",
      "/assets/cases/40/3.webp"
    ],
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
    "image": "/assets/cases/39/1.webp",
    "images": [
      "/assets/cases/39/1.webp",
      "/assets/cases/39/2.webp"
    ],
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
    "image": "/assets/cases/38/1.webp",
    "images": [
      "/assets/cases/38/1.webp",
      "/assets/cases/38/2.webp",
      "/assets/cases/38/3.webp",
      "/assets/cases/38/4.webp",
      "/assets/cases/38/5.webp",
      "/assets/cases/38/6.webp",
      "/assets/cases/38/7.webp",
      "/assets/cases/38/8.webp",
      "/assets/cases/38/9.webp",
      "/assets/cases/38/10.webp",
      "/assets/cases/38/11.webp",
      "/assets/cases/38/12.webp",
      "/assets/cases/38/13.webp",
      "/assets/cases/38/14.webp",
      "/assets/cases/38/15.webp"
    ],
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
    "image": "/assets/cases/37/1.webp",
    "images": [
      "/assets/cases/37/1.webp",
      "/assets/cases/37/2.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/36/1.webp",
    "images": [
      "/assets/cases/36/1.webp",
      "/assets/cases/36/2.webp"
    ],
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
    "image": "/assets/cases/35/1.webp",
    "images": [
      "/assets/cases/35/1.webp",
      "/assets/cases/35/2.webp",
      "/assets/cases/35/3.webp"
    ],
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
    "image": "/assets/cases/34/1.webp",
    "images": [
      "/assets/cases/34/1.webp",
      "/assets/cases/34/2.webp"
    ],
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
    "image": "/assets/cases/33/1.webp",
    "images": [
      "/assets/cases/33/1.webp",
      "/assets/cases/33/2.webp",
      "/assets/cases/33/3.webp",
      "/assets/cases/33/4.webp",
      "/assets/cases/33/5.webp",
      "/assets/cases/33/6.webp",
      "/assets/cases/33/7.webp"
    ],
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
    "image": "/assets/cases/32/1.webp",
    "images": [
      "/assets/cases/32/1.webp",
      "/assets/cases/32/2.webp",
      "/assets/cases/32/3.webp",
      "/assets/cases/32/4.webp",
      "/assets/cases/32/5.webp"
    ],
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
    "image": "/assets/cases/31/1.webp",
    "images": [
      "/assets/cases/31/1.webp",
      "/assets/cases/31/2.webp",
      "/assets/cases/31/3.webp",
      "/assets/cases/31/4.webp",
      "/assets/cases/31/5.webp",
      "/assets/cases/31/6.webp",
      "/assets/cases/31/7.webp",
      "/assets/cases/31/8.webp",
      "/assets/cases/31/9.webp",
      "/assets/cases/31/10.webp",
      "/assets/cases/31/11.webp",
      "/assets/cases/31/12.webp",
      "/assets/cases/31/13.webp",
      "/assets/cases/31/14.webp",
      "/assets/cases/31/15.webp",
      "/assets/cases/31/16.webp",
      "/assets/cases/31/17.webp",
      "/assets/cases/31/18.webp",
      "/assets/cases/31/19.webp",
      "/assets/cases/31/20.webp",
      "/assets/cases/31/21.webp",
      "/assets/cases/31/22.webp",
      "/assets/cases/31/23.webp",
      "/assets/cases/31/24.webp",
      "/assets/cases/31/25.webp",
      "/assets/cases/31/26.webp",
      "/assets/cases/31/27.webp",
      "/assets/cases/31/28.webp",
      "/assets/cases/31/29.webp",
      "/assets/cases/31/30.webp",
      "/assets/cases/31/31.webp",
      "/assets/cases/31/32.webp",
      "/assets/cases/31/33.webp",
      "/assets/cases/31/34.webp",
      "/assets/cases/31/35.webp"
    ],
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
    "image": "/assets/cases/30/1.webp",
    "images": [
      "/assets/cases/30/1.webp",
      "/assets/cases/30/2.webp",
      "/assets/cases/30/3.webp",
      "/assets/cases/30/4.webp",
      "/assets/cases/30/5.webp",
      "/assets/cases/30/6.webp",
      "/assets/cases/30/7.webp",
      "/assets/cases/30/8.webp",
      "/assets/cases/30/9.webp",
      "/assets/cases/30/10.webp",
      "/assets/cases/30/11.webp",
      "/assets/cases/30/12.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/127/1.webp",
    "images": [
      "/assets/cases/127/1.webp",
      "/assets/cases/127/2.webp",
      "/assets/cases/127/3.webp",
      "/assets/cases/127/4.webp",
      "/assets/cases/127/5.webp",
      "/assets/cases/127/6.webp",
      "/assets/cases/127/7.webp",
      "/assets/cases/127/8.webp",
      "/assets/cases/127/9.webp",
      "/assets/cases/127/10.webp",
      "/assets/cases/127/11.webp",
      "/assets/cases/127/12.webp",
      "/assets/cases/127/13.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/126/1.webp",
    "images": [
      "/assets/cases/126/1.webp",
      "/assets/cases/126/2.webp",
      "/assets/cases/126/3.webp",
      "/assets/cases/126/4.webp",
      "/assets/cases/126/5.webp",
      "/assets/cases/126/6.webp",
      "/assets/cases/126/7.webp",
      "/assets/cases/126/8.webp",
      "/assets/cases/126/9.webp",
      "/assets/cases/126/10.webp",
      "/assets/cases/126/11.webp",
      "/assets/cases/126/12.webp",
      "/assets/cases/126/13.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/120/1.webp",
    "images": [
      "/assets/cases/120/1.webp"
    ],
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
    "image": "/assets/cases/119/1.webp",
    "images": [
      "/assets/cases/119/1.webp",
      "/assets/cases/119/2.webp",
      "/assets/cases/119/3.webp",
      "/assets/cases/119/4.webp",
      "/assets/cases/119/5.webp",
      "/assets/cases/119/6.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/118/1.webp",
    "images": [
      "/assets/cases/118/1.webp",
      "/assets/cases/118/2.webp",
      "/assets/cases/118/3.webp",
      "/assets/cases/118/4.webp",
      "/assets/cases/118/5.webp",
      "/assets/cases/118/6.webp",
      "/assets/cases/118/7.webp"
    ],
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
    "image": "/assets/cases/117/1.webp",
    "images": [
      "/assets/cases/117/1.webp",
      "/assets/cases/117/2.webp",
      "/assets/cases/117/3.webp",
      "/assets/cases/117/4.webp",
      "/assets/cases/117/5.webp",
      "/assets/cases/117/6.webp",
      "/assets/cases/117/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/115/1.webp",
    "images": [
      "/assets/cases/115/1.webp",
      "/assets/cases/115/2.webp",
      "/assets/cases/115/3.webp",
      "/assets/cases/115/4.webp",
      "/assets/cases/115/5.webp",
      "/assets/cases/115/6.webp",
      "/assets/cases/115/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/114/1.webp",
    "images": [
      "/assets/cases/114/1.webp",
      "/assets/cases/114/2.webp",
      "/assets/cases/114/3.webp",
      "/assets/cases/114/4.webp",
      "/assets/cases/114/5.webp",
      "/assets/cases/114/6.webp",
      "/assets/cases/114/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/113/1.webp",
    "images": [
      "/assets/cases/113/1.webp",
      "/assets/cases/113/2.webp",
      "/assets/cases/113/3.webp",
      "/assets/cases/113/4.webp",
      "/assets/cases/113/5.webp",
      "/assets/cases/113/6.webp",
      "/assets/cases/113/7.webp",
      "/assets/cases/113/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/111/1.webp",
    "images": [
      "/assets/cases/111/1.webp",
      "/assets/cases/111/2.webp",
      "/assets/cases/111/3.webp",
      "/assets/cases/111/4.webp",
      "/assets/cases/111/5.webp",
      "/assets/cases/111/6.webp",
      "/assets/cases/111/7.webp",
      "/assets/cases/111/8.webp",
      "/assets/cases/111/9.webp",
      "/assets/cases/111/10.webp",
      "/assets/cases/111/11.webp",
      "/assets/cases/111/12.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/110/1.webp",
    "images": [
      "/assets/cases/110/1.webp",
      "/assets/cases/110/2.webp",
      "/assets/cases/110/3.webp",
      "/assets/cases/110/4.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/109/1.webp",
    "images": [
      "/assets/cases/109/1.webp",
      "/assets/cases/109/2.webp",
      "/assets/cases/109/3.webp",
      "/assets/cases/109/4.webp",
      "/assets/cases/109/5.webp"
    ],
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
    "image": "/assets/cases/107/1.webp",
    "images": [
      "/assets/cases/107/1.webp",
      "/assets/cases/107/2.webp",
      "/assets/cases/107/3.webp",
      "/assets/cases/107/4.webp",
      "/assets/cases/107/5.webp",
      "/assets/cases/107/6.webp",
      "/assets/cases/107/7.webp",
      "/assets/cases/107/8.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/106/1.webp",
    "images": [
      "/assets/cases/106/1.webp",
      "/assets/cases/106/2.webp",
      "/assets/cases/106/3.webp",
      "/assets/cases/106/4.webp",
      "/assets/cases/106/5.webp",
      "/assets/cases/106/6.webp",
      "/assets/cases/106/7.webp",
      "/assets/cases/106/8.webp",
      "/assets/cases/106/9.webp",
      "/assets/cases/106/10.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/105/1.webp",
    "images": [
      "/assets/cases/105/1.webp",
      "/assets/cases/105/2.webp",
      "/assets/cases/105/3.webp",
      "/assets/cases/105/4.webp",
      "/assets/cases/105/5.webp"
    ],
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
    "image": "/assets/cases/104/1.webp",
    "images": [
      "/assets/cases/104/1.webp",
      "/assets/cases/104/2.webp",
      "/assets/cases/104/3.webp",
      "/assets/cases/104/4.webp",
      "/assets/cases/104/5.webp",
      "/assets/cases/104/6.webp",
      "/assets/cases/104/7.webp",
      "/assets/cases/104/8.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/103/1.webp",
    "images": [
      "/assets/cases/103/1.webp",
      "/assets/cases/103/2.webp",
      "/assets/cases/103/3.webp"
    ],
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
    "image": "/assets/cases/101/1.webp",
    "images": [
      "/assets/cases/101/1.webp",
      "/assets/cases/101/2.webp",
      "/assets/cases/101/3.webp",
      "/assets/cases/101/4.webp",
      "/assets/cases/101/5.webp",
      "/assets/cases/101/6.webp",
      "/assets/cases/101/7.webp",
      "/assets/cases/101/8.webp",
      "/assets/cases/101/9.webp",
      "/assets/cases/101/10.webp",
      "/assets/cases/101/11.webp",
      "/assets/cases/101/12.webp",
      "/assets/cases/101/13.webp",
      "/assets/cases/101/14.webp",
      "/assets/cases/101/15.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/100/1.webp",
    "images": [
      "/assets/cases/100/1.webp",
      "/assets/cases/100/2.webp",
      "/assets/cases/100/3.webp",
      "/assets/cases/100/4.webp",
      "/assets/cases/100/5.webp",
      "/assets/cases/100/6.webp",
      "/assets/cases/100/7.webp",
      "/assets/cases/100/8.webp",
      "/assets/cases/100/9.webp",
      "/assets/cases/100/10.webp",
      "/assets/cases/100/11.webp",
      "/assets/cases/100/12.webp",
      "/assets/cases/100/13.webp",
      "/assets/cases/100/14.webp",
      "/assets/cases/100/15.webp",
      "/assets/cases/100/16.webp",
      "/assets/cases/100/17.webp",
      "/assets/cases/100/18.webp",
      "/assets/cases/100/19.webp",
      "/assets/cases/100/20.webp",
      "/assets/cases/100/21.webp",
      "/assets/cases/100/22.webp",
      "/assets/cases/100/23.webp",
      "/assets/cases/100/24.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/112/1.webp",
    "images": [
      "/assets/cases/112/1.webp",
      "/assets/cases/112/2.webp",
      "/assets/cases/112/3.webp",
      "/assets/cases/112/4.webp",
      "/assets/cases/112/5.webp",
      "/assets/cases/112/6.webp",
      "/assets/cases/112/7.webp",
      "/assets/cases/112/8.webp",
      "/assets/cases/112/9.webp",
      "/assets/cases/112/10.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/132/1.webp",
    "images": [
      "/assets/cases/132/1.webp",
      "/assets/cases/132/2.webp",
      "/assets/cases/132/3.webp",
      "/assets/cases/132/4.webp",
      "/assets/cases/132/5.webp",
      "/assets/cases/132/6.webp",
      "/assets/cases/132/7.webp",
      "/assets/cases/132/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/121/1.webp",
    "images": [
      "/assets/cases/121/1.webp",
      "/assets/cases/121/2.webp",
      "/assets/cases/121/3.webp",
      "/assets/cases/121/4.webp",
      "/assets/cases/121/5.webp",
      "/assets/cases/121/6.webp",
      "/assets/cases/121/7.webp",
      "/assets/cases/121/8.webp",
      "/assets/cases/121/9.webp",
      "/assets/cases/121/10.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/131/1.webp",
    "images": [
      "/assets/cases/131/1.webp",
      "/assets/cases/131/2.webp",
      "/assets/cases/131/3.webp",
      "/assets/cases/131/4.webp",
      "/assets/cases/131/5.webp",
      "/assets/cases/131/6.webp",
      "/assets/cases/131/7.webp",
      "/assets/cases/131/8.webp",
      "/assets/cases/131/9.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/128/1.webp",
    "images": [
      "/assets/cases/128/1.webp",
      "/assets/cases/128/2.webp",
      "/assets/cases/128/3.webp",
      "/assets/cases/128/4.webp",
      "/assets/cases/128/5.webp",
      "/assets/cases/128/6.webp",
      "/assets/cases/128/7.webp",
      "/assets/cases/128/8.webp",
      "/assets/cases/128/9.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/9/1.webp",
    "images": [
      "/assets/cases/9/1.webp",
      "/assets/cases/9/2.webp",
      "/assets/cases/9/3.webp",
      "/assets/cases/9/4.webp",
      "/assets/cases/9/5.webp",
      "/assets/cases/9/6.webp"
    ],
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
    "image": "/assets/cases/7/1.webp",
    "images": [
      "/assets/cases/7/1.webp",
      "/assets/cases/7/2.webp",
      "/assets/cases/7/3.webp",
      "/assets/cases/7/4.webp",
      "/assets/cases/7/5.webp",
      "/assets/cases/7/6.webp",
      "/assets/cases/7/7.webp"
    ],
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
    "image": "/assets/cases/29/1.webp",
    "images": [
      "/assets/cases/29/1.webp",
      "/assets/cases/29/2.webp",
      "/assets/cases/29/3.webp",
      "/assets/cases/29/4.webp",
      "/assets/cases/29/5.webp",
      "/assets/cases/29/6.webp",
      "/assets/cases/29/7.webp",
      "/assets/cases/29/8.webp",
      "/assets/cases/29/9.webp",
      "/assets/cases/29/10.webp",
      "/assets/cases/29/11.webp",
      "/assets/cases/29/12.webp",
      "/assets/cases/29/13.webp",
      "/assets/cases/29/14.webp",
      "/assets/cases/29/15.webp",
      "/assets/cases/29/16.webp",
      "/assets/cases/29/17.webp",
      "/assets/cases/29/18.webp",
      "/assets/cases/29/19.webp",
      "/assets/cases/29/20.webp",
      "/assets/cases/29/21.webp",
      "/assets/cases/29/22.webp",
      "/assets/cases/29/23.webp",
      "/assets/cases/29/24.webp",
      "/assets/cases/29/25.webp",
      "/assets/cases/29/26.webp",
      "/assets/cases/29/27.webp",
      "/assets/cases/29/28.webp",
      "/assets/cases/29/29.webp",
      "/assets/cases/29/30.webp",
      "/assets/cases/29/31.webp",
      "/assets/cases/29/32.webp",
      "/assets/cases/29/33.webp",
      "/assets/cases/29/34.webp",
      "/assets/cases/29/35.webp",
      "/assets/cases/29/36.webp",
      "/assets/cases/29/37.webp",
      "/assets/cases/29/38.webp",
      "/assets/cases/29/39.webp",
      "/assets/cases/29/40.webp",
      "/assets/cases/29/41.webp",
      "/assets/cases/29/42.webp"
    ],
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
    "image": "/assets/cases/28/1.webp",
    "images": [
      "/assets/cases/28/1.webp"
    ],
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
    "image": "/assets/cases/27/1.webp",
    "images": [
      "/assets/cases/27/1.webp",
      "/assets/cases/27/2.webp",
      "/assets/cases/27/3.webp",
      "/assets/cases/27/4.webp"
    ],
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
    "image": "/assets/cases/26/1.webp",
    "images": [
      "/assets/cases/26/1.webp",
      "/assets/cases/26/2.webp",
      "/assets/cases/26/3.webp",
      "/assets/cases/26/4.webp",
      "/assets/cases/26/5.webp",
      "/assets/cases/26/6.webp",
      "/assets/cases/26/7.webp",
      "/assets/cases/26/8.webp",
      "/assets/cases/26/9.webp",
      "/assets/cases/26/10.webp",
      "/assets/cases/26/11.webp",
      "/assets/cases/26/12.webp",
      "/assets/cases/26/13.webp",
      "/assets/cases/26/14.webp",
      "/assets/cases/26/15.webp",
      "/assets/cases/26/16.webp",
      "/assets/cases/26/17.webp",
      "/assets/cases/26/18.webp",
      "/assets/cases/26/19.webp",
      "/assets/cases/26/20.webp",
      "/assets/cases/26/21.webp",
      "/assets/cases/26/22.webp",
      "/assets/cases/26/23.webp",
      "/assets/cases/26/24.webp",
      "/assets/cases/26/25.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/24/1.webp",
    "images": [
      "/assets/cases/24/1.webp",
      "/assets/cases/24/2.webp",
      "/assets/cases/24/3.webp",
      "/assets/cases/24/4.webp",
      "/assets/cases/24/5.webp",
      "/assets/cases/24/6.webp",
      "/assets/cases/24/7.webp",
      "/assets/cases/24/8.webp",
      "/assets/cases/24/9.webp",
      "/assets/cases/24/10.webp",
      "/assets/cases/24/11.webp",
      "/assets/cases/24/12.webp",
      "/assets/cases/24/13.webp",
      "/assets/cases/24/14.webp",
      "/assets/cases/24/15.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/22/1.webp",
    "images": [
      "/assets/cases/22/1.webp",
      "/assets/cases/22/2.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/21/1.webp",
    "images": [
      "/assets/cases/21/1.webp",
      "/assets/cases/21/2.webp",
      "/assets/cases/21/3.webp",
      "/assets/cases/21/4.webp",
      "/assets/cases/21/5.webp",
      "/assets/cases/21/6.webp",
      "/assets/cases/21/7.webp",
      "/assets/cases/21/8.webp",
      "/assets/cases/21/9.webp",
      "/assets/cases/21/10.webp",
      "/assets/cases/21/11.webp",
      "/assets/cases/21/12.webp",
      "/assets/cases/21/13.webp",
      "/assets/cases/21/14.webp",
      "/assets/cases/21/15.webp",
      "/assets/cases/21/16.webp",
      "/assets/cases/21/17.webp",
      "/assets/cases/21/18.webp",
      "/assets/cases/21/19.webp",
      "/assets/cases/21/20.webp",
      "/assets/cases/21/21.webp",
      "/assets/cases/21/22.webp"
    ],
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
    "image": "/assets/cases/19/1.webp",
    "images": [
      "/assets/cases/19/1.webp",
      "/assets/cases/19/2.webp",
      "/assets/cases/19/3.webp",
      "/assets/cases/19/4.webp",
      "/assets/cases/19/5.webp",
      "/assets/cases/19/6.webp"
    ],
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
    "image": "/assets/cases/18/1.webp",
    "images": [
      "/assets/cases/18/1.webp",
      "/assets/cases/18/2.webp",
      "/assets/cases/18/3.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/17/1.webp",
    "images": [
      "/assets/cases/17/1.webp"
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
    "category": "展馆展览",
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
    "image": "/assets/cases/130/1.webp",
    "images": [
      "/assets/cases/130/1.webp",
      "/assets/cases/130/2.webp",
      "/assets/cases/130/3.webp",
      "/assets/cases/130/4.webp",
      "/assets/cases/130/5.webp",
      "/assets/cases/130/6.webp",
      "/assets/cases/130/7.webp",
      "/assets/cases/130/8.webp",
      "/assets/cases/130/9.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/13/1.webp",
    "images": [
      "/assets/cases/13/1.webp"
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
    "category": "空间设计",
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
    "image": "/assets/cases/10/1.webp",
    "images": [
      "/assets/cases/10/1.webp",
      "/assets/cases/10/2.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/75/1.webp",
    "images": [
      "/assets/cases/75/1.webp",
      "/assets/cases/75/2.webp",
      "/assets/cases/75/3.webp",
      "/assets/cases/75/4.webp",
      "/assets/cases/75/5.webp",
      "/assets/cases/75/6.webp",
      "/assets/cases/75/7.webp",
      "/assets/cases/75/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/116/1.webp",
    "images": [
      "/assets/cases/116/1.webp",
      "/assets/cases/116/2.webp",
      "/assets/cases/116/3.webp",
      "/assets/cases/116/4.webp",
      "/assets/cases/116/5.webp",
      "/assets/cases/116/6.webp",
      "/assets/cases/116/7.webp",
      "/assets/cases/116/8.webp",
      "/assets/cases/116/9.webp",
      "/assets/cases/116/10.webp",
      "/assets/cases/116/11.webp",
      "/assets/cases/116/12.webp",
      "/assets/cases/116/13.webp",
      "/assets/cases/116/14.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/108/1.webp",
    "images": [
      "/assets/cases/108/1.webp",
      "/assets/cases/108/2.webp",
      "/assets/cases/108/3.webp",
      "/assets/cases/108/4.webp",
      "/assets/cases/108/5.webp",
      "/assets/cases/108/6.webp",
      "/assets/cases/108/7.webp",
      "/assets/cases/108/8.webp",
      "/assets/cases/108/9.webp",
      "/assets/cases/108/10.webp",
      "/assets/cases/108/11.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/102/1.webp",
    "images": [
      "/assets/cases/102/1.webp",
      "/assets/cases/102/2.webp",
      "/assets/cases/102/3.webp",
      "/assets/cases/102/4.webp",
      "/assets/cases/102/5.webp",
      "/assets/cases/102/6.webp",
      "/assets/cases/102/7.webp",
      "/assets/cases/102/8.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/77/1.webp",
    "images": [
      "/assets/cases/77/1.webp",
      "/assets/cases/77/2.webp",
      "/assets/cases/77/3.webp",
      "/assets/cases/77/4.webp",
      "/assets/cases/77/5.webp",
      "/assets/cases/77/6.webp",
      "/assets/cases/77/7.webp",
      "/assets/cases/77/8.webp",
      "/assets/cases/77/9.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/15/1.webp",
    "images": [
      "/assets/cases/15/1.webp",
      "/assets/cases/15/2.webp",
      "/assets/cases/15/3.webp",
      "/assets/cases/15/4.webp",
      "/assets/cases/15/5.webp",
      "/assets/cases/15/6.webp",
      "/assets/cases/15/7.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/16/1.webp",
    "images": [
      "/assets/cases/16/1.webp",
      "/assets/cases/16/2.webp",
      "/assets/cases/16/3.webp",
      "/assets/cases/16/4.webp",
      "/assets/cases/16/5.webp",
      "/assets/cases/16/6.webp",
      "/assets/cases/16/7.webp"
    ],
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
    "image": "/assets/cases/6/1.webp",
    "images": [
      "/assets/cases/6/1.webp",
      "/assets/cases/6/2.webp",
      "/assets/cases/6/3.webp",
      "/assets/cases/6/4.webp",
      "/assets/cases/6/5.webp"
    ],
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
    "image": "/assets/cases/5/1.webp",
    "images": [
      "/assets/cases/5/1.webp",
      "/assets/cases/5/2.webp",
      "/assets/cases/5/3.webp",
      "/assets/cases/5/4.webp",
      "/assets/cases/5/5.webp",
      "/assets/cases/5/6.webp"
    ],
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
    "image": "/assets/cases/4/1.webp",
    "images": [
      "/assets/cases/4/1.webp",
      "/assets/cases/4/2.webp",
      "/assets/cases/4/3.webp",
      "/assets/cases/4/4.webp",
      "/assets/cases/4/5.webp",
      "/assets/cases/4/6.webp",
      "/assets/cases/4/7.webp"
    ],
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
    "category": "展馆展览",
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
    "image": "/assets/cases/129/1.webp",
    "images": [
      "/assets/cases/129/1.webp",
      "/assets/cases/129/2.webp",
      "/assets/cases/129/3.webp",
      "/assets/cases/129/4.webp",
      "/assets/cases/129/5.webp",
      "/assets/cases/129/6.webp",
      "/assets/cases/129/7.webp",
      "/assets/cases/129/8.webp"
    ],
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
    "image": "/assets/cases/20/1.webp",
    "images": [
      "/assets/cases/20/1.webp",
      "/assets/cases/20/2.webp",
      "/assets/cases/20/3.webp",
      "/assets/cases/20/4.webp",
      "/assets/cases/20/5.webp"
    ],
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
    "image": "/assets/cases/2/1.webp",
    "images": [
      "/assets/cases/2/1.webp",
      "/assets/cases/2/2.webp",
      "/assets/cases/2/3.webp",
      "/assets/cases/2/4.webp"
    ],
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
    "image": "/assets/cases/1/1.webp",
    "images": [
      "/assets/cases/1/1.webp",
      "/assets/cases/1/2.webp",
      "/assets/cases/1/3.webp",
      "/assets/cases/1/4.webp"
    ],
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
    "image": "/assets/cases/3/1.webp",
    "images": [
      "/assets/cases/3/1.webp",
      "/assets/cases/3/2.webp",
      "/assets/cases/3/3.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/12/1.webp",
    "images": [
      "/assets/cases/12/1.webp",
      "/assets/cases/12/2.webp",
      "/assets/cases/12/3.webp",
      "/assets/cases/12/4.webp",
      "/assets/cases/12/5.webp",
      "/assets/cases/12/6.webp",
      "/assets/cases/12/7.webp",
      "/assets/cases/12/8.webp",
      "/assets/cases/12/9.webp",
      "/assets/cases/12/10.webp",
      "/assets/cases/12/11.webp"
    ],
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
    "category": "空间设计",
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
    "image": "/assets/cases/14/1.webp",
    "images": [
      "/assets/cases/14/1.webp",
      "/assets/cases/14/2.webp",
      "/assets/cases/14/3.webp",
      "/assets/cases/14/4.webp",
      "/assets/cases/14/5.webp"
    ],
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
