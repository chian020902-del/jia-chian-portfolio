const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const cursorGlow = document.querySelector(".cursor-glow");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

document.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hide", !match);
    });
  });
});

const translations = {
  en: {
    "nav.logo": "Jia Chian Tan",
    "nav.about": "About",
    "nav.work": "Work",
    "nav.projects": "Projects",
    "nav.resume": "Resume",
    "nav.contact": "Contact",

    "hero.eyebrow": "Marketing · Brand Activation · Event Execution",
    "hero.title": "Turning brand moments into memorable consumer experiences.",
    "hero.subtitle": "I am a Malaysian who studied Advertising at Fudan University in Shanghai and gained hands-on marketing experience in China. I bring a cross-cultural perspective to brand activations, content, and visual storytelling.",
    "hero.viewWork": "View Work",
    "hero.emailMe": "Email Me",
    "hero.statOne": "Campaign impressions supported",
    "hero.statTwo": "Personal Xiaohongshu Views",

    "about.eyebrow": "About",
    "about.title": "Between cultures, brands, and creative ideas.",
    "about.p1": "Growing up in Malaysia and studying Advertising in Shanghai gave me two cultural lenses to observe people, brands, and content. My experience sits between brand-side marketing execution and agency-side creative thinking from FMCG activations and sales materials to content planning, social storytelling, and advertising proposals.",
    "about.stat1Title": "Malaysia×Shanghai",
    "about.stat1Text": "Cross-cultural perspective",
    "about.stat2Title": "Brand-side + agency-side exposure",
    "about.stat2Text": "Internships",
    "about.stat3Title": "CN / EN / BM",
    "about.stat3Text": "Trilingual communication",

    "work.eyebrow": "Brand Exposure",
    "work.title": "Brands and projects I have worked with or planned for.",

    "projects.eyebrow": "Selected Projects",
    "projects.title": "Case studies with event, content, design, and activation thinking.",
    "filters.all": "All",
    "filters.event": "Event",
    "filters.content": "Content",
    "filters.strategy": "Strategy",
    "filters.design": "Design",

    "cards.view": "View case",
    "cards.ciie.tag": "Event · KOL · FMCG",
    "cards.ciie.title": "CIIE Brand Activation · Lactalis Group",
    "cards.ciie.desc": "Supported Lactalis Group’s brand activation at the China International Import Expo, helping connect premium dairy products with Chinese consumers, media, KOLs, and business partners through booth experience, tasting sessions, and digital amplification.",
    "cards.topchef.tag": "Professional F&B Event",
    "cards.topchef.title": "TOP CHEF Professional Demo · Lactalis Group",
    "cards.topchef.desc": "Supported a premium professional F&B demo event under Lactalis Group, targeting bakery, hotel, and foodservice professionals through chef demonstrations, product application, on-site engagement, and digital recap content.",
    "cards.president.tag": "Brand Activation",
    "cards.president.title": "Président Galette Des Rois Competition · Lactalis Group",
    "cards.president.desc": "Supported a Président brand activation combining bakery partner collaboration, public participation, livestream engagement, product promotion, and post-event social media exposure.",
    "cards.oiwas.tag": "Award-winning Strategy",
    "cards.oiwas.title": "OIWAS Integrated Marketing Proposal",
    "cards.oiwas.desc": "Led an award-winning integrated marketing proposal for OIWAS, using youth insight, IP storytelling, offline activation, and CSR extension to reposition the luggage brand in a more relatable and culturally engaging way.",
   "cards.presidentSocial.tag": "Brand Social Content",
    "cards.presidentSocial.title": "Président Social Content Operation · Lactalis Group",
    "cards.presidentSocial.desc": "Supported RED and WeChat content operation for Président during Lactalis internship.",
    "cards.xhs.tag": "Personal Branding · RED",
    "cards.xhs.title": "RED Personal Branding Account",
    "cards.xhs.desc": "Built and managed a personal branding account on RED, documenting experiences in marketing, career development, reading, travel, cultural observation, and personal growth through long-term content operation.",
    "cards.podcast.metric": "Podcast plays",
    "cards.podcast.tag": "Content Operation",
    "cards.podcast.title": "“Myriad Faces” Podcast Production",
    "cards.podcast.desc": "Co-created and produced a lifestyle podcast exploring youth culture, social issues, personal identity, and diverse life experiences through long-form audio storytelling.",
    "cards.gevi.tag": "Product Launch",
    "cards.gevi.title": "GEVI New Product Launch Proposal",
    "cards.gevi.desc": "Developed a cross-border e-commerce launch proposal for GEVI’s Adella countertop ice maker, targeting North American lifestyle consumers through market research, product positioning, and integrated communication planning.",
    "cards.design.tag": "Graphic Design",
    "cards.design.title": "Product Packaging & Marketing Materials · J.R. Simplot",
    "cards.design.desc": "Supported J.R. Simplot’s product communication through packaging design, bilingual sales materials, catalogs, and visual assets for avocado and potato product lines.",
    "cards.quike.tag": "Poster Design",
    "cards.quike.title": "Quike Medicine Poster Design",
    "cards.quike.desc": "A graphic advertising work translating product message into clear visual communication.",

    "resume.eyebrow": "Resume & Portfolio",
    "resume.title": "Want a quick overview?",
    "resume.desc": "A public version of my selected work is available on this website. For the full resume or portfolio PDF, feel free to contact me by email or LinkedIn.",
    "resume.emailMe": "Email Me",
    "resume.viewLinkedIn": "View LinkedIn",

    "contact.eyebrow": "Contact",
    "contact.title": "Let’s connect.",
    "contact.desc": "Open to marketing roles that connect brand thinking, content, events, and consumer experience — with room for cross-cultural perspective, creative ideas, and hands-on execution.",
    "contact.xhs": "Xiaohongshu",
    "contact.xhsText": "View my content",
    "contact.privateLabel": "Private Contact",
    "contact.privateText": "WeChat / phone available upon request",
  },
  zh: {
    "nav.logo": "陈佳芊",
    "nav.about": "关于我",
    "nav.work": "合作品牌",
    "nav.projects": "项目展示",
    "nav.resume": "简历",
    "nav.contact": "联系我",

    "hero.eyebrow": "市场营销 · 品牌活动 · 内容运营",
    "hero.title": "把品牌时刻，变成让人记住的体验。",
    "hero.subtitle": "我是来自马来西亚的复旦大学广告系毕业生，曾在上海学习广告，并在中国市场参与品牌与内容实习。马来西亚成长背景与中国市场经验，让我能从不同文化语境理解用户、内容与品牌表达。",
    "hero.viewWork": "查看项目",
    "hero.emailMe": "发送邮件",
    "hero.statOne": "支持项目传播曝光",
    "hero.statTwo": "小红书累计阅读",

    "about.eyebrow": "关于我",
    "about.title": "在不同文化之间，理解品牌与人。",
    "about.p1": "在马来西亚成长、到上海学习广告，让我习惯从不止一种文化语境去观察人、内容和品牌。我的经历连接了品牌方执行与创意侧思考：从FMCG品牌活动、销售物料，到内容策划、社交传播和创意提案，我希望把品牌想说的话，变成用户能看见、能参与、也能记住的体验。",
    "about.stat1Title": "马来西亚 × 上海",
    "about.stat1Text": "双文化观察视角",
    "about.stat2Text": "段实习经历",
    "about.stat3Title": "中 / 英 / 马",
    "about.stat3Text": "三语沟通能力",

    "work.eyebrow": "品牌经验",
    "work.title": "我曾接触、参与或策划过营销活动的品牌与项目。",

    "projects.eyebrow": "精选项目",
    "projects.title": "涵盖活动策划、内容运营、策略提案与视觉设计的案例展示。",
    "filters.all": "全部",
    "filters.event": "活动",
    "filters.content": "内容",
    "filters.strategy": "策略",
    "filters.design": "设计",

    "cards.view": "查看案例",
    "cards.ciie.tag": "活动 · KOL · FMCG",
    "cards.ciie.title": "中国国际进口博览会品牌活动 · 兰特黎斯集团",
    "cards.ciie.desc": "参与兰特黎斯集团在中国国际进口博览会期间的品牌活动执行，通过展位体验、产品品鉴、KOL合作与后期社交媒体传播，帮助品牌连接中国消费者、媒体、KOL及潜在商业合作伙伴。",
    "cards.topchef.tag": "专业餐饮活动",
    "cards.topchef.title": "TOP CHEF 专业主厨演示活动 · 兰特黎斯集团",
    "cards.topchef.desc": "参与兰特黎斯集团旗下高端专业餐饮活动，通过主厨演示、产品应用展示、现场互动与后期内容传播，面向烘焙店、酒店及餐饮行业专业人士提升品牌认知。",
    "cards.president.tag": "品牌活动",
    "cards.president.title": "Président 总统国王饼争霸赛 · 兰特黎斯集团",
    "cards.president.desc": "参与Président总统品牌活动执行，将烘焙合作伙伴、公众参与、直播互动、产品推广与社交媒体传播结合，强化品牌在专业烘焙场景中的影响力。",
    "cards.oiwas.tag": "获奖策略提案",
    "cards.oiwas.title": "爱华仕箱包整合营销策划案",
    "cards.oiwas.desc": "主导爱华仕箱包整合营销策划案，通过年轻用户洞察、IP叙事、线下活动与公益延展，帮助品牌以更具亲和力和文化讨论度的方式实现年轻化传播。",
    "cards.presidentSocial.tag": "品牌账号运营",
    "cards.presidentSocial.title": "Président 总统乳制品社交媒体内容运营 · 兰特黎斯集团",
    "cards.presidentSocial.desc": "在兰特黎斯实习期间，参与 Président 小红书与微信公众号内容运营。",
    "cards.xhs.tag": "个人品牌 · 小红书",
    "cards.xhs.title": "小红书个人品牌账号运营",
    "cards.xhs.desc": "独立运营个人小红书账号，围绕市场营销、职业成长、阅读分享、旅行记录、跨文化观察及个人成长进行长期内容输出，探索个人品牌与平台内容运营方法。",
    "cards.podcast.metric": "播客收听",
    "cards.podcast.tag": "内容运营",
    "cards.podcast.title": "《千人千面》播客制作",
    "cards.podcast.desc": "共同发起并制作一档生活方式播客，通过长音频内容探讨青年文化、社会议题、个人身份与不同人群的生活经验。",
    "cards.gevi.tag": "新品上市",
    "cards.gevi.title": "GEVI 新品上市整合传播策划",
    "cards.gevi.desc": "为GEVI Adella台式制冰机制定跨境电商新品上市方案，面向北美生活方式消费人群，通过市场研究、产品定位与整合传播规划推动新品认知与转化。",
    "cards.design.tag": "平面设计",
    "cards.design.title": "产品包装与营销物料设计 · 辛普劳",
    "cards.design.desc": "参与牛油果泥及薯类产品线的包装设计、双语销售物料、产品手册与视觉资料制作，支持产品传播与销售沟通。",
    "cards.quike.tag": "平面广告设计",
    "cards.quike.title": "快克药业平面广告设计",
    "cards.quike.desc": "将产品信息转化为清晰、易记的广告视觉表达。",

    "resume.eyebrow": "简历与作品集",
    "resume.title": "想快速了解我的经历？",
    "resume.desc": "网站中展示了我的精选项目与案例。如需完整简历或作品集 PDF，欢迎通过邮箱或 LinkedIn 联系我。",
    "resume.emailMe": "发送邮件",
    "resume.viewLinkedIn": "查看 LinkedIn",

    "contact.eyebrow": "联系方式",
    "contact.title": "欢迎联系我。",
    "contact.desc": "期待探索连接品牌思考、内容表达、活动执行与用户体验的市场岗位，也希望在跨文化视角、创意想法与落地执行之间持续成长。",
    "contact.xhs": "小红书",
    "contact.xhsText": "查看我的内容",
    "contact.privateLabel": "私人联系方式",
    "contact.privateText": "微信 / 电话可根据需要提供"  
  }
};

const caseData = {
  en: {
    ciie: {
      title: "CIIE Brand Activation · Lactalis Group",
      image: "assets/images/ciie.jpg",
      summary: "Supported Lactalis Group’s brand activation at the China International Import Expo, helping connect premium dairy products with Chinese consumers, media, KOLs, and business partners through booth experience, tasting sessions, and digital amplification.",
      details: [
        ["Project Overview", "A large-scale brand activation at CIIE designed to strengthen Lactalis Group’s premium and international brand image in the Chinese market."],
        ["My Role", "Supported pre-event planning, tasting session preparation, on-site coordination, KOL communication, and post-event content follow-up across WeChat and Xiaohongshu."],
        ["Execution Highlights", "Assisted with product tasting sessions, booth interaction, KOL attendance, social content review, and post-event recap materials to extend offline engagement into online exposure."],
        ["Key Results", "Attracted strong booth traffic, reached over one million targeted users through KOL collaborations, and supported business discussions with F&B, retail, and local government partners including Holiland and Xinghua Government."]
      ],
      gallery: ["assets/images/ciie.jpg", "assets/images/ciiegallery.jpg", "assets/images/ciiegallerytwo.jpg"]
    },
    topchef: {
      title: "TOP CHEF Professional Demo · Lactalis Group",
      image: "assets/images/topchef.jpg",
      summary: "Supported a premium professional F&B demo event under Lactalis Group, targeting bakery, hotel, and foodservice professionals through chef demonstrations, product application, on-site engagement, and digital recap content.",
      details: [
         ["Project Overview", "A professional demo event designed to showcase the application value of Président, Galbani, and Pauls products in premium baking and foodservice scenarios."],
         ["My Role", "Supported creative planning, event flow preparation, cross-functional coordination, on-site execution, Chengdu session hosting, and post-event review."],
         ["Execution Highlights", "Coordinated with marketing, sales, chefs, vendors, and MCN partners to manage guest experience, event rhythm, product materials, photography, video, and social media content."],
         ["Key Results", "Two sessions attracted 90+ professional attendees and generated 8,000+ online interactions, extending the event’s influence beyond the offline venue."]
      ],
      gallery: ["assets/images/topchef.jpg", "assets/images/banner.jpg", "assets/images/topchefbeijing.jpg"]
    },
    president: {
      title: "Président Galette des Rois Competition · Lactalis Group",
      image: "assets/images/gallete.png",
      summary: "Supported a Président brand activation combining bakery partner collaboration, public participation, livestream engagement, product promotion, and post-event social media exposure.",
      details: [
       ["Project Overview", "A seasonal brand activation centered on Président butter and Galette des Rois, connecting professional bakery partners with public consumer engagement."],
         ["My Role", "Supported pre-event planning, on-site execution, flow management, spatial layout, guest experience, and post-event digital content planning."],
         ["Execution Highlights", "Helped connect To-B bakery collaboration with To-C onsite experience through competition viewing, tasting, livestream, photo check-in, and voucher redemption."],
         ["Key Results", "Strengthened Président butter’s relevance in professional baking scenarios and supported online exposure across WeChat and RED."]
      ],
      gallery: ["assets/images/gallete.png", "assets/images/galettegallery.jpg", "assets/images/galettegallerytwo.jpg"]
    },
    oiwas: {
      title: "OIWAS Integrated Marketing Proposal",
      image: "assets/images/oiwaslandscape.png",
      summary: "Led an award-winning integrated marketing proposal for OIWAS, using youth insight, IP storytelling, offline activation, and CSR extension to reposition the luggage brand in a more relatable and culturally engaging way.",
      details: [
        ["Project Overview", "A student-led integrated marketing proposal created for the National Advertising Art Design Competition, focusing on brand rejuvenation and youth communication."],
         ["My Role", "Served as project lead, responsible for market research, competitor analysis, creative direction, IP concept development, visual planning, and final deck integration."],
         ["Strategy Highlights", "Created the “Tǔ Baozi” IP concept to connect OIWAS with young people’s discussions around “tacky” versus “trendy,” while extending the campaign through staged storytelling and luggage donation."],
         ["Key Results", "Won 1st Prize in the Planning Category of the National Advertising Art Design Competition — Shanghai Division."]
      ],
      gallery: ["assets/images/oiwasfirst.png", "assets/images/oiwasgallery.png", "assets/images/oiwasgallerytwo.png"]
    },
     presidentSocial: {
      title: "Président Social Content Operation · Lactalis Group",
      image: "assets/images/wechatintro.png",
      summary: "Supported Président’s Xiaohongshu and WeChat content operation during my internship at Lactalis Group, helping connect product communication, brand activities, and social storytelling.",
      details: [
        ["Project Overview", "A brand-side social content project supporting Président’s digital communication across Xiaohongshu and WeChat."],
        ["My Role", "Supported content planning, copywriting, visual review, activity recap content, and platform-specific communication alignment."],
        ["RED Performance", "The project delivered 4 million+ overall impressions across Xiaohongshu, with strong organic and paid content performance. "],
         ["WeChat Performance", "WeChat articles achieved an average read count of 2,000+ per article. Co-branded articles with bakery partners performed better due to audience crossover between the brand and partner communities."],
        ["Marketing Value", "Helped extend offline brand activities into social content and maintain consistency across brand tone, product message, and platform format."]
      ],
      gallery: [
        "assets/images/redintro.png",
        "assets/images/red.png",
        "assets/images/wechat.png"
      ]
    },  
    xhs: {
      title: "RED Personal Branding Account",
      image: "assets/images/xhs.png",
      summary: "Built and managed a personal branding account on RED, documenting experiences in marketing, career development, reading, travel, cultural observation, and personal growth through long-term content operation.",
      stats: [
        ["181", "Followers"],
        ["910", "Total Likes & Saves"],
        ["50", "Published Posts"],
        ["18,259", "Total Views"]
      ],
      details: [
        ["Project Overview", "A self-initiated content operation project focused on building a long-term personal brand through authentic storytelling and platform-native content."],
        ["My Role", "Acted as content strategist and creator, responsible for content planning, topic research, copywriting, photography, video editing, graphic design, analytics, community interaction, and performance review."],
        ["Content Strategy", "Developed recurring content pillars including reading notes, career and job search journey, Malaysia travel, China lifestyle observations, marketing experience, and personal growth."],
        ["Key Results", "Published 50 posts, gained 181 followers, achieved 910 total likes and saves, and reached 18K+ total views."]
      ],
      gallery: ["assets/images/xhs.png", "assets/images/xhsgallery.jpg", "assets/images/xhsgallerytwo.jpg"],
      link: "https://xhslink.com/m/7T7WyduLmDw",
      linkText: "Open Xiaohongshu"
    },
    podcast: {
      title: "“Myriad Faces” Podcast Production",
      image: "assets/images/xiaoyuzhou.png",
      summary: "Co-created and produced a lifestyle podcast exploring youth culture, social issues, personal identity, and diverse life experiences through long-form audio storytelling.",
      stats: [
        ["943", "Subscribers"],
        ["10K+", "Plays Per Episode"],
      ],
      details: [
        ["Project Overview", "A long-term content project designed to explore social trends and youth perspectives through podcast conversations."],
        ["My Role", "Responsible for topic selection, episode planning, scriptwriting, hosting, audio editing, publishing, and content distribution."],
        ["Content Strategy", "Focused on relatable youth topics, social observation, and personal storytelling to build emotional resonance with listeners."],
        ["Key Results", "Grew the podcast to 10K+ plays and 900+ organic followers."]
      ],
      gallery: ["assets/images/xyz.jpg", "assets/images/xyzgallery.jpg", "assets/images/xyzgallerytwo.jpg"],
      link: "https://www.xiaoyuzhoufm.com/podcast/66069dbc6722253dd0f6680c",
      linkText: "Open Podcast"
    },
    gevi: {
      title: "GEVI New Product Launch Proposal",
      image: "assets/images/geviproject.png",
      summary: "Developed a cross-border e-commerce launch proposal for GEVI’s Adella countertop ice maker, targeting North American lifestyle consumers through market research, product positioning, and integrated communication planning.",
      details: [
       ["Project Overview", "A product launch proposal designed for a cross-border e-commerce brand entering the North American home appliance market."],
         ["My Role", "Responsible for market research, competitor analysis, target audience definition, product positioning, and campaign planning."],
         ["Strategy Highlights", "Positioned Adella as a convenient, smart, and easy-to-clean countertop ice maker for quality lifestyle seekers and home-party users."],
         ["Key Results", "Built an integrated launch plan covering paid social ads, TikTok KOL / UGC content, website optimization, comparison content, and SEO-driven conversion."]
      ],
      gallery: ["assets/images/geviproject.png", "assets/images/gevigallery.png", "assets/images/gevigallerytwo.png"]
    },
    design: {
      title: "Product Packaging & Marketing Materials · J.R. Simplot",
      image: "assets/images/avocado.png",
      summary: "Supported J.R. Simplot’s product communication through packaging design, bilingual sales materials, catalogs, and visual assets for avocado and potato product lines.",
      details: [
        ["Project Overview", "A marketing design project completed during my internship at J.R. Simplot, supporting product communication and sales enablement for avocado and potato product lines."],
         ["My Role", "Supported packaging design, bilingual sales kits, catalogs, presentation decks, and visual material development for distributors and QSR clients."],
         ["Design Focus", "Translated product features, brand positioning, and sales information into clearer visual materials through layout, color, product imagery, and bilingual content organization."],
         ["Key Results", "Helped improve product communication consistency across business channels and supported sales conversations with distributors and foodservice clients."]
      ],
      gallery: ["assets/images/avocado.png", "assets/images/avocadogallery.png"]
    },
      quike: {
        title: "Quike Medicine Poster Design",
        image: "assets/images/quikebackground.png",
        summary: "Created a poster concept for Quike Medicine, translating the brand message into a clear and memorable visual communication idea.",
        details: [
          ["Project Overview", "A student advertising design project created for the Academy Award of Advertising Festival of Chinese College Students."],
          ["My Role", "Responsible for visual concept, layout design, message expression, and final poster execution."],
          ["Creative Focus", "Used a simple visual idea to communicate the product benefit and strengthen message recall."],
          ["Achievement", "Selected as a Finalist in the Graphic Category."]
        ],
        gallery: [
          "assets/images/quike.png",
          "assets/images/quikeone.png",
          "assets/images/quiketwo.png"
        ]
      }
  },
  zh: {
    ciie: {
      title: "中国国际进口博览会品牌活动 · 兰特黎斯集团",
      image: "assets/images/ciie.jpg",
      summary: "参与兰特黎斯集团在中国国际进口博览会期间的品牌活动执行，通过展位体验、产品品鉴、KOL合作与后期社交媒体传播，帮助品牌连接中国消费者、媒体、KOL及潜在商业合作伙伴。",
      details: [
        ["项目简介", "该项目是兰特黎斯集团在进博会期间的大型品牌活动，旨在强化品牌在中国市场的高端、国际化与专业形象。"],
        ["我的职责", "参与前期活动规划、品鉴会准备、现场流程协调、KOL沟通，以及微信和小红书平台的后期内容跟进。"],
        ["执行内容", "协助推进产品品鉴会、展位互动、KOL到场体验、社交媒体内容审核及活动回顾物料整理，将线下展会体验延展为线上传播声量。"],
        ["项目成果", "展位现场吸引了大量观众停留与互动，提升了兰特黎斯集团在消费者端的品牌可见度。KOL合作内容触达超过100万目标用户，帮助品牌将进博会现场声量延展至年轻消费群体。同时，项目也支持了品牌与餐饮、零售及地方政府相关伙伴的商务沟通，包括好利来与兴化政府等。"]
      ],
      gallery: ["assets/images/ciie.jpg", "assets/images/ciiegallery.jpg", "assets/images/ciiegallerytwo.jpg"]
    },
    topchef: {
      title: "TOP CHEF 专业主厨演示活动 · 兰特黎斯集团",
      image: "assets/images/topchef.jpg",
      summary: "参与兰特黎斯集团旗下高端专业餐饮活动，通过主厨演示、产品应用展示、现场互动与后期内容传播，面向烘焙店、酒店及餐饮行业专业人士提升品牌认知。",
      details: [
       ["项目简介", "该活动以Président、Galbani、Pauls等品牌产品在高端烘焙及餐饮场景中的应用为核心，强化品牌的专业度与行业影响力。"],
        ["我的职责", "参与创意策划、活动流程准备、跨部门协调、现场执行、成都场主持，以及活动后期复盘。"],
        ["执行亮点", "与市场、销售、主厨、供应商及MCN伙伴协作，推进嘉宾体验、活动节奏、产品物料、摄影摄像及社交媒体内容产出。"],
        ["项目成果", "两场活动共吸引90+位行业专业人士参与，并带来8,000+次线上互动，使活动影响力从线下场景延伸至线上传播。"]
      ],
      gallery: ["assets/images/topchef.jpg", "assets/images/banner.jpg", "assets/images/topchefbeijing.jpg"]
    },
    president: {
      title: "Président 总统国王饼争霸赛 · 兰特黎斯集团",
      image: "assets/images/gallete.png",
      summary: "参与Président总统品牌活动执行，将烘焙合作伙伴、公众参与、直播互动、产品推广与社交媒体传播结合，强化品牌在专业烘焙场景中的影响力。",
      details: [
        ["项目简介", "该项目围绕Président黄油与国王饼展开，是结合专业烘焙合作与公众消费体验的季节性品牌活动。"],
        ["我的职责", "参与前期策划、现场执行、流程管理、空间布局、嘉宾体验，以及后期线上传播内容规划。"],
        ["执行亮点", "通过比赛观摩、产品试吃、现场直播、拍照打卡及兑换机制，将To-B烘焙合作与To-C现场体验结合。"],
        ["项目成果", "加强Président黄油在专业烘焙场景中的品牌认知，并支持微信与小红书平台的活动曝光。"]
      ],
      gallery: ["assets/images/gallete.png", "assets/images/galettegallery.jpg", "assets/images/galettegallerytwo.jpg"]
    },
    oiwas: {
      title: "爱华仕箱包整合营销策划案",
      image: "assets/images/oiwaslandscape.png",
      summary: "主导爱华仕箱包整合营销策划案，通过年轻用户洞察、IP叙事、线下活动与公益延展，帮助品牌以更具亲和力和文化讨论度的方式实现年轻化传播。",
      details: [
       ["项目简介", "该项目为大广赛参赛策划案，围绕品牌年轻化与青年用户沟通展开，重点解决品牌形象更新与内容传播的问题。"],
        ["我的职责", "担任小组组长，负责市场研究、竞品分析、创意方向、IP概念设计、视觉规划及最终方案整合。"],
        ["策略亮点", "创造“土包子”IP概念，连接年轻人对于“土味”与“潮流”的讨论，并通过阶段式故事线与旧行李箱捐赠活动延展品牌传播。"],
        ["项目成果", "获得大广赛上海赛区策划案类一等奖。"]
      ],
      gallery: ["assets/images/oiwasfirst.png", "assets/images/oiwasgallery.png", "assets/images/oiwasgallerytwo.png"]
    },
    presidentSocial: {
        title: "Président 总统乳制品社交媒体内容运营 · 兰特黎斯集团",
        image: "assets/images/wechatintro.png",
        summary: "在兰特黎斯市场部实习期间，参与 Président 总统乳制品小红书与微信公众号内容运营，协助将产品传播、品牌活动与社交内容表达结合。",
        details: [
          ["项目简介", "该项目围绕 Président 总统乳制品在小红书与微信公众号的品牌内容传播展开，支持品牌在中国市场的社交媒体沟通。"],
          ["我的职责", "参与内容规划、文案撰写、视觉审核、活动回顾内容整理，以及不同平台传播形式的调整。"],
          ["小红书成果", "项目在小红书平台带来 400万+ 整体曝光，并在自然内容与付费内容上均取得较好表现。"],
            ["微信成果", "微信公众号文章平均阅读量达到 2,000+，与烘焙合作品牌共同发布的内容表现尤其突出。"],
          ["营销价值", "将线下品牌活动延展为线上内容资产，并保持品牌语气、产品信息与平台表达方式的一致性。"]
        ],
        gallery: [
          "assets/images/redintro.png",
          "assets/images/red.png",
          "assets/images/wechat.png"
        ]
      },
    xhs: {
      title: "小红书个人品牌账号运营",
      image: "assets/images/xhs.png",
      summary: "独立运营个人小红书账号，围绕市场营销、职业成长、阅读分享、旅行记录、跨文化观察及个人成长进行长期内容输出，探索个人品牌与平台内容运营方法。",
      stats: [
        ["181", "位粉丝"],
        ["910", "累计获赞&收藏"],
        ["50", "累计发布内容"],
        ["18,259", "累计阅读量"]
      ],
      details: [
        ["项目简介", "该项目是一个主动型内容运营项目，目标是通过真实经验分享与平台原生内容表达，建立长期个人品牌。"],
        ["我的职责", "作为内容策划与内容创作者，负责内容规划、选题研究、文案撰写、摄影与视频剪辑、图文设计、数据分析、评论互动及内容复盘。"],
        ["内容策略", "建立多个长期内容方向，包括阅读笔记、求职成长记录、马来西亚旅行、中国生活观察、市场营销经验与个人成长。"],
        ["项目成果", "累计发布50篇内容，获得181位粉丝，累计获赞与收藏910次，累计阅读量18K+。"]
      ],
      gallery: ["assets/images/xhs.png", "assets/images/xhsgallery.jpg", "assets/images/xhsgallerytwo.jpg"],
      link: "https://xhslink.com/m/7T7WyduLmDw",
      linkText: "打开小红书"
    },
    podcast: {
      title: "《千人千面》播客制作",
      image: "assets/images/xiaoyuzhou.png",
      summary: "共同发起并制作一档生活方式播客，通过长音频内容探讨青年文化、社会议题、个人身份与不同人群的生活经验。",
          stats: [
        ["943", "订阅者"],
        ["10K+", "单集播放量"],
      ],
      details: [
        ["项目简介", "该项目是一个长期内容运营项目，通过播客对话形式观察社会趋势与青年生活态度。"],
        ["我的职责", "负责选题策划、节目规划、脚本撰写、主持、音频剪辑、发布与内容分发。"],
        ["内容策略", "围绕青年议题、社会观察与个人故事展开，提升内容的共鸣感与持续讨论度。"],
        ["项目成果", "播客累计播放量超过10K，并获得900+自然关注者。"]
      ],
       gallery: ["assets/images/xyz.jpg", "assets/images/xyzgallery.jpg", "assets/images/xyzgallerytwo.jpg"],
      link: "https://www.xiaoyuzhoufm.com/podcast/66069dbc6722253dd0f6680c",
      linkText: "打开小宇宙"
    },
    gevi: {
      title: "GEVI 新品上市整合传播策划",
      image: "assets/images/geviproject.png",
      summary: "为GEVI Adella台式制冰机制定跨境电商新品上市方案，面向北美生活方式消费人群，通过市场研究、产品定位与整合传播规划推动新品认知与转化。",
      details: [
       ["项目简介", "该项目是针对北美家电市场的跨境电商新品上市策划，重点解决新品认知、差异化定位与线上转化问题。"],
        ["我的职责", "负责市场研究、竞品分析、目标人群定义、产品定位及整合传播策划。"],
        ["策略亮点", "将Adella定位为便捷、智能、易清洁的台式制冰机，面向重视生活品质与家庭聚会场景的用户。"],
        ["执行方向", "围绕社交广告、TikTok KOL / UGC内容、官网优化、产品对比内容及SEO转化路径制定上市传播计划。"]
      ],
      gallery: ["assets/images/geviproject.png", "assets/images/gevigallery.png", "assets/images/gevigallerytwo.png"]
    },
    design: {
      title: "产品包装与营销物料设计 · 辛普劳",
      image: "assets/images/avocado.png",
      summary: "在辛普劳市场部实习期间，参与牛油果泥及薯类产品线的包装设计、双语销售物料、产品手册与视觉资料制作，支持产品传播与销售沟通。",
      details: [
       ["项目简介", "该项目完成于辛普劳市场部实习期间，围绕牛油果泥及薯类产品线，支持产品传播、销售沟通及渠道客户资料准备。"],
        ["我的职责", "参与包装设计、双语销售资料、产品手册、展示型PPT及视觉物料制作，服务经销商及QSR客户沟通场景。"],
        ["设计重点", "通过版式、色彩、产品图片与中英文信息整理，将产品特点、品牌定位及销售重点转化为更清晰的视觉表达。"],
        ["营销价值", "提升产品资料在不同业务渠道中的传播一致性，并支持销售团队与经销商及餐饮客户的沟通。"]
      ],
      gallery: ["assets/images/avocado.png", "assets/images/avocadogallery.png"]
    },
    quike: {
      title: "快克药业平面广告设计",
      image: "assets/images/quikebackground.png",
      summary: "围绕快克药业品牌信息进行平面广告创作，将产品利益点转化为更直观、易记的视觉表达。",
      details: [
        ["项目简介", "该项目为学院奖参赛平面作品，围绕品牌传播主题进行广告创意与视觉设计。"],
        ["我的职责", "负责视觉概念、版式设计、信息表达与最终海报执行。"],
        ["创意重点", "通过简洁的视觉概念传递产品利益点，提高广告信息的识别度与记忆点。"],
        ["项目成果", "获得学院奖全国平面类入围奖。"]
      ],
      gallery: [
        "assets/images/quike.png",
        "assets/images/quikeone.png",
        "assets/images/quiketwo.png"
      ]
    }
  }
};

let currentLang = localStorage.getItem("portfolioLang") || "en";

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolioLang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const value = translations[lang][key];
    if (value) el.textContent = value;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const resumeDownload = document.querySelector(".resume-download");
  const activeResume = document.querySelector(".active-resume-link");
  const activePortfolio = document.querySelector(".active-portfolio-link");

  if (resumeDownload) {
    resumeDownload.href = lang === "zh" ? "resume-cn.pdf" : "resume-en.pdf";
  }

  if (activeResume) {
    activeResume.href = lang === "zh" ? "resume-cn.pdf" : "resume-en.pdf";
  }

  if (activePortfolio) {
    activePortfolio.href = lang === "zh" ? "portfolio-cn.pdf" : "portfolio-en.pdf";
  }
}

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage(currentLang);

const modal = document.getElementById("caseModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.querySelector(".close-modal");

function openCase(projectKey) {
  const data = caseData[currentLang][projectKey];
  if (!data) return;

  const imageMarkup = data.image
    ? `<img src="${data.image}" alt="${data.title} visual" />`
    : `<div class="text-only-card"><span class="big-number">10K+</span><p>${currentLang === "zh" ? "播客收听" : "Podcast plays"}</p></div>`;

  const statsMarkup = data.stats
    ? `<div class="modal-stats">
        ${data.stats.map(([number, label]) => `
          <div class="modal-stat">
            <strong>${number}</strong>
            <span>${label}</span>
          </div>
        `).join("")}
      </div>`
    : "";

  const galleryMarkup = data.gallery
    ? `<h3 class="modal-section-title">${currentLang === "zh" ? "图片展示" : "Gallery"}</h3>
     <div class="modal-gallery">
       ${data.gallery
         .map(
           (src) => `
              <button class="gallery-img-btn" type="button" data-img="${src}" aria-label="Open gallery image">
                <img src="${src}" alt="${data.title} gallery image" />
              </button>
           `
        )
        .join("")}
    </div>`
  : "";

  const linkMarkup = data.link
    ? `<div class="case-link"><a class="button primary magnetic" href="${data.link}" target="_blank" rel="noopener">${data.linkText || "View link"}</a></div>`
    : "";

  modalBody.innerHTML = `
    <div class="modal-hero">
      ${imageMarkup}
      <div>
        <p class="eyebrow">${currentLang === "zh" ? "案例展示" : "Case Study"}</p>
        <h2>${data.title}</h2>
        <p>${data.summary}</p>
        ${linkMarkup}
      </div>
    </div>
    ${statsMarkup}
    <div class="modal-list">
      ${data.details.map(([label, text]) => `
        <div>
          <strong>${label}</strong>
          <p>${text}</p>
        </div>
      `).join("")}
    </div>
    ${galleryMarkup}
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".open-modal").forEach((button) => {
  button.addEventListener("click", () => openCase(button.dataset.project));
});

function closeCase() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", closeCase);
document.querySelector(".modal-backdrop").addEventListener("click", closeCase);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCase();
});
// Gallery image lightbox
document.addEventListener("click", (event) => {
  const galleryButton = event.target.closest(".gallery-img-btn");

  if (galleryButton) {
    const imageSrc = galleryButton.dataset.img;
    openLightbox(imageSrc);
  }

  if (
    event.target.classList.contains("lightbox-backdrop") ||
    event.target.classList.contains("lightbox-close")
  ) {
    closeLightbox();
  }
});

function openLightbox(imageSrc) {
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lightbox img");

  lightboxImage.src = imageSrc;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lightbox img");

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});