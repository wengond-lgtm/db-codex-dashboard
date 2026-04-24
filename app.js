(function () {
  const PAGE = document.body.dataset.page || "overview";

  const ICONS = {
    grid: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M20 4C12.5 4.6 7.4 8.5 5.4 14.3 4.4 17.1 5.1 19.6 7 21c1.3-5 4.4-8.6 9.7-11.2-4.4 3.2-7 6.9-8 11.2 7.7-.8 11.9-6.8 11.3-17Z"/></svg>',
    device: '<svg viewBox="0 0 24 24"><path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 4v4h4V7H8Zm0 7v3h8v-3H8Zm7-7v4h2V7h-2Z"/></svg>',
    sprout: '<svg viewBox="0 0 24 24"><path d="M12 21V11M12 11C9.2 6.8 5.5 5.4 2.9 6.1 3.5 10.2 6.6 12.4 12 11Zm0 0c2.9-4.1 6.6-5.5 9.2-4.8-.6 4-3.7 6.2-9.2 4.8Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bars: '<svg viewBox="0 0 24 24"><path d="M4 19V9h4v10H4Zm6 0V4h4v15h-4Zm6 0v-7h4v7h-4Z"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><path d="m12 2 1.3 3.2 3.4.5-2.4 2.4.6 3.4L12 9.8 9.1 11.5l.6-3.4-2.4-2.4 3.4-.5L12 2Zm-7.3 11 2.6 1.7-.5 3.1 2.9-1.3 2.3 2.2 2.3-2.2 2.9 1.3-.5-3.1 2.6-1.7-3.1-.8-.8-3.1-2 2.4H10.6l-2-2.4-.8 3.1-3.1.8Z"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M4 7h4l1.4-2h5.2L16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm8 3.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Z"/></svg>',
    thermometer: '<svg viewBox="0 0 24 24"><path d="M14 14.8V5a4 4 0 0 0-8 0v9.8a6 6 0 1 0 8 0ZM10 3a2 2 0 0 1 2 2v10.7l.7.6A4 4 0 1 1 7.3 16.3l.7-.6V5a2 2 0 0 1 2-2Z"/></svg>',
    water: '<svg viewBox="0 0 24 24"><path d="M12 2s7 7.2 7 12.1A7 7 0 0 1 5 14.1C5 9.2 12 2 12 2Zm0 17a5 5 0 0 0 5-5c0-2.6-2.8-6.5-5-9-2.2 2.5-5 6.4-5 9a5 5 0 0 0 5 5Z"/></svg>',
    co2: '<svg viewBox="0 0 24 24"><path d="M8.5 18h9a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.3-1.5A5.5 5.5 0 0 0 8.5 18Zm-2.2-8.3.9-.1.3-.9a4 4 0 0 1 7.8.9v1.3l1.3-.1h.4a2.5 2.5 0 0 1 .5 5h-9a3.5 3.5 0 0 1-2.2-6.1ZM7 13h2v1H7v-1Zm3 0h2v1h-2v-1Zm3 0h2v1h-2v-1Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><path d="M11 2h2v4h-2V2Zm0 16h2v4h-2v-4ZM2 11h4v2H2v-2Zm16 0h4v2h-4v-2ZM4.2 5.6l1.4-1.4L8.4 7 7 8.4 4.2 5.6Zm11.4 11.4 1.4-1.4 2.8 2.8-1.4 1.4-2.8-2.8Zm2.8-12.8 1.4 1.4L17 8.4 15.6 7l2.8-2.8ZM7 15.6 8.4 17l-2.8 2.8-1.4-1.4L7 15.6ZM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2 3 14h7l-1 8 11-13h-7l1-7Z"/></svg>',
    recycle: '<svg viewBox="0 0 24 24"><path d="M7.6 4.2 10 2.8l2.5 4.3-2.4 1.4-.8-1.4-2.5 4.4-2.4-1.4 2.5-4.4-1.7 1-.9-1.6 3.3-1.9Zm9.8 4.3 2.4 1.4-2.5 4.4 1.7-1 .9 1.6-3.3 1.9-2.4 1.4-2.5-4.3 2.4-1.4.8 1.4 2.5-4.4ZM7.2 19h5.1v3H7.2a4.2 4.2 0 0 1-3.6-6.3l1.2-2.1 2.6 1.5-1.2 2.1A1.2 1.2 0 0 0 7.2 19Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5.2 3.4 9 8 11 4.6-2 8-5.8 8-11V5l-8-3Zm0 2.2 6 2.3V11c0 4.1-2.4 7-6 8.7C8.4 18 6 15.1 6 11V6.5l6-2.3Z"/></svg>',
    person: '<svg viewBox="0 0 24 24"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.1 0-7.5 2.8-7.5 6.2V22h15v-1.8c0-3.4-3.4-6.2-7.5-6.2Z"/></svg>',
    tray: '<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5V5Zm2 2v4h4V7H7Zm6 0v4h4V7h-4ZM7 13v4h4v-4H7Zm6 0v4h4v-4h-4Z"/></svg>',
    beaker: '<svg viewBox="0 0 24 24"><path d="M8 2h8v2h-1v5.5l4.7 8.1A3 3 0 0 1 17.1 22H6.9a3 3 0 0 1-2.6-4.4L9 9.5V4H8V2Zm3 8.1-5 8.5a1 1 0 0 0 .9 1.4h10.2a1 1 0 0 0 .9-1.4l-5-8.5V4h-2v6.1Z"/></svg>',
    seed: '<svg viewBox="0 0 24 24"><path d="M12 21V10.5M12 10.5C8.8 7.4 5.6 6.6 3 8c1 4 4.1 5.9 9 2.5Zm0 0c3.2-3.1 6.4-3.9 9-2.5-1 4-4.1 5.9-9 2.5Z"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v8h2.2l2-3H21v6h-2.1a3 3 0 0 1-5.8 0H9.9a3 3 0 0 1-5.8 0H3V6Zm2 2v6h7V8H5Zm12.2 5-1.1 1.6H19V13h-1.8ZM7 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24"><path d="M9 2h6l1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3l1-2Zm1.2 4-.5 1h4.6l-.5-1h-3.6ZM7 11h10v2H7v-2Zm0 4h7v2H7v-2Z"/></svg>'
  };

  const ROUTES = [
    { key: "overview", label: "基地集群总览", file: "index.html" },
    { key: "dongguan", label: "北京大学东莞光电研究院", file: "dongguan.html" },
    { key: "qingdao", label: "青岛富士康", file: "qingdao.html" },
    { key: "beidahuang", label: "黑龙江北大荒", file: "beidahuang.html" },
    { key: "shaanxi", label: "陕西崔家湾", file: "shaanxi.html" }
  ];

  const OVERVIEW_BASES = [
    {
      key: "dongguan",
      file: "dongguan.html",
      no: "01",
      title: "北京大学东莞光电<br>研究院光生物应用研发中心",
      image: "assets/overview-dongguan.jpg",
      accent: "mint",
      stats: [
        { icon: "leaf", label: "种植面积", value: "12,450", unit: "m²" },
        { icon: "device", label: "设备总数", value: "286", unit: "台" },
        { icon: "sprout", label: "当前作物", value: "36", unit: "种" }
      ]
    },
    {
      key: "qingdao",
      file: "qingdao.html",
      no: "02",
      title: "青岛富士康<br>植物工厂数据中心",
      image: "assets/overview-qingdao.jpg",
      accent: "blue",
      stats: [
        { icon: "leaf", label: "种植面积", value: "28,600", unit: "m²" },
        { icon: "device", label: "设备总数", value: "512", unit: "台" },
        { icon: "sprout", label: "当前作物", value: "42", unit: "种" }
      ]
    },
    {
      key: "beidahuang",
      file: "beidahuang.html",
      no: "03",
      title: "黑龙江北大荒<br>育秧中心",
      image: "assets/overview-beidahuang.jpg",
      accent: "violet",
      stats: [
        { icon: "sprout", label: "育秧面积", value: "15,800", unit: "m²" },
        { icon: "device", label: "设备总数", value: "198", unit: "台" },
        { icon: "seed", label: "日均育秧量", value: "120", unit: "万株" }
      ]
    },
    {
      key: "shaanxi",
      file: "shaanxi.html",
      no: "04",
      title: "陕西崔家湾<br>红薯实验中心",
      image: "assets/overview-shaanxi.jpg",
      accent: "cyan",
      stats: [
        { icon: "leaf", label: "种植面积", value: "9,750", unit: "m²" },
        { icon: "device", label: "设备总数", value: "164", unit: "台" },
        { icon: "seed", label: "当前作物", value: "18", unit: "种" }
      ]
    }
  ];

  const TOP10 = [
    ["奶油生菜", 22.5],
    ["翠叶绿", 20.1],
    ["羽衣甘蓝", 18.7],
    ["小菠菜", 16.4],
    ["薄荷", 14.8],
    ["芽苗菜", 13.2],
    ["乌塌菜", 11.9],
    ["萝卜苗", 9.7],
    ["西蓝花苗", 8.3],
    ["罗马生菜", 7.1]
  ];

  const EQUIPMENT_ROWS = [
    { icon: "truck", name: "AGV搬运车", runs: "56", unit: "次", rate: 98.6, fault: 0, duration: 0 },
    { icon: "device", name: "加液机", runs: "48", unit: "次", rate: 97.3, fault: 1, duration: 12 },
    { icon: "beaker", name: "配肥机", runs: "48", unit: "次", rate: 96.8, fault: 1, duration: 18 },
    { icon: "seed", name: "播种机", runs: "60", unit: "次", rate: 98.1, fault: 0, duration: 0 },
    { icon: "gear", name: "动力组", runs: "60", unit: "次", rate: 97.6, fault: 1, duration: 15 }
  ];

  const DETAIL = {
    dongguan: {
      title: "北京大学东莞光电研究院光生物应用研发中心",
      layout: "detail-grid",
      productionMode: "dual",
      zones: [
        {
          name: "垂直种植区",
          image: "assets/base-dongguan.png",
          storage: "220",
          total: "312",
          occupancy: 80,
          quality: 98.2,
          color: "mint",
          top: TOP10
        },
        {
          name: "集装箱种植区",
          image: "assets/factory-dongguan.png",
          storage: "220",
          total: "312",
          occupancy: 80,
          quality: 98.2,
          color: "blue",
          top: TOP10.map((item, i) => [item[0], Math.max(6.6, item[1] - (i % 4) * 0.4 - 1.2)])
        }
      ],
      envAreas: [
        { name: "垂直种植区", temp: 23.6, humidity: 68.2, co2: 826, light: 312 },
        { name: "集装箱种植区", temp: 24.1, humidity: 72.4, co2: 748, light: 286 },
        { name: "育苗区", temp: 22.8, humidity: 75.6, co2: 902, light: 198 }
      ],
      economy: {
        energy: [
          ["补光电能(kWh)", "86,500"],
          ["环控电能(kWh)", "63,200"],
          ["总耗电量(kWh)", "149,700"],
          ["太阳能发电(预估)", "140,000 kWh/年"]
        ],
        gas: [
          ["CO₂补充/消耗(kg)", "-1,248"],
          ["O₂产出估算(kg)", "1,876"]
        ],
        kpis: commonKpis()
      }
    },
    qingdao: {
      title: "青岛富士康植物工厂数据中心",
      layout: "detail-grid qingdao-grid",
      productionMode: "single",
      factoryImage: "assets/factory-qingdao.png",
      storage: "6500",
      total: "6720",
      occupancy: 96,
      quality: 98.2,
      top: TOP10.map((item, i) => [item[0], Math.max(7.5, item[1] - i * 0.35)]),
      envAreas: [
        { name: "垂直种植区", temp: 23.6, humidity: 68.2, co2: 826, light: 312 },
        { name: "育苗区", temp: 24.1, humidity: 72.4, co2: 748, light: 286 },
        { name: "催芽区", temp: 22.8, humidity: 75.6, co2: 902, light: 198 }
      ],
      economy: {
        energy: [
          ["补光电能(kWh)", "86,500"],
          ["环控电能(kWh)", "63,200"],
          ["总耗电量(kWh)", "149,700"],
          ["营养液/水耗(m³)", "1,876.5"]
        ],
        gas: [
          ["CO₂补充/消耗(kg)", "-1,248"],
          ["O₂产出估算(kg)", "1,876"]
        ],
        kpis: commonKpis()
      }
    },
    beidahuang: {
      title: "黑龙江北大荒育秧中心",
      layout: "seedling-grid",
      cropName: "本月育秧数",
      envAreas: [
        { name: "种植区", temp: 23.6, humidity: 68.2, co2: 826, light: 312 },
        { name: "育苗区", temp: 24.1, humidity: 72.4, co2: 748, light: 286 }
      ],
      economyCards: seedlingEconomy()
    },
    shaanxi: {
      title: "陕西崔家湾红薯实验中心",
      layout: "seedling-grid",
      cropName: "本月红薯产出数",
      trayImage: "assets/sweetpotato-tray.png",
      envAreas: [
        { name: "种植区", temp: 23.6, humidity: 68.7, co2: 826, light: 312 },
        { name: "育苗区", temp: 24.1, humidity: 72.4, co2: 748, light: 286 }
      ],
      economyCards: seedlingEconomy(),
      labRows: [
        { icon: "sprout", name: "红薯苗高度(cm)", value: "18.6", change: "↑ 6.2%", trend: [34, 41, 38, 48, 43, 57, 49, 52, 46], up: true },
        { icon: "leaf", name: "茎粗(mm)", value: "2.86", change: "↑ 4.1%", trend: [24, 27, 25, 32, 31, 23, 21, 24, 27], up: true },
        { icon: "seed", name: "根系长度(cm)", value: "12.3", change: "↑ 7.8%", trend: [38, 40, 44, 39, 46, 41, 34, 32, 36], up: true },
        { icon: "shield", name: "病害指数(级)", value: "0.32", change: "↓ 2.4%", trend: [38, 32, 34, 29, 33, 30, 31, 28, 30], up: false },
        { icon: "beaker", name: "营养液EC(mS/cm)", value: "1.82", change: "↑ 1.5%", trend: [31, 35, 34, 39, 36, 34, 33, 31, 32], up: true },
        { icon: "water", name: "营养液pH", value: "5.82", change: "↓ 0.6%", trend: [36, 38, 41, 44, 37, 32, 29, 30, 34], up: false }
      ]
    }
  };

  function commonKpis() {
    return [
      { icon: "leaf", label: "单位产量能耗", value: "0.96", unit: "kWh/kg", delta: "" },
      { icon: "co2", label: "固碳量", value: "12.45", unit: "tCO₂/年", delta: "" },
      { icon: "bolt", label: "绿能替代率", value: "76.3", unit: "%", delta: "较昨日 ↑ 1.9%" },
      { icon: "person", label: "人工成本降低", value: "28.7", unit: "%", delta: "较昨日 ↑ 2.6%" },
      { icon: "recycle", label: "资源循环利用率", value: "92", unit: "%", delta: "较昨日 ↑ 2.3%" }
    ];
  }

  function seedlingEconomy() {
    return [
      { icon: "bolt", label: "补光电能(kWh)", value: "86,500", delta: "较昨日 ↓ 2.1%", accent: "violet" },
      { icon: "gear", label: "环控电能(kWh)", value: "63,200", delta: "较昨日 ↑ 1.7%", accent: "blue" },
      { icon: "bolt", label: "总耗电量(kWh)", value: "149,700", delta: "较昨日 ↓ 1.9%", accent: "mint" },
      { icon: "water", label: "营养液/水耗(m³)", value: "1,876", delta: "较昨日 ↓ 2.3%", accent: "blue" },
      { icon: "leaf", label: "单位产量能耗(kg/kWh)", value: "0.96", delta: "较上月 ↓ 1.8%", accent: "mint" }
    ];
  }

  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = renderPage(PAGE);
  bindPage();
  updateClock();
  setInterval(updateClock, 1000);
  resizeStage();
  window.addEventListener("resize", resizeStage);

  function renderPage(page) {
    if (page === "overview") {
      return shell("植物工厂数据管理中心", false, renderOverview());
    }
    const detail = DETAIL[page] || DETAIL.dongguan;
    return shell(detail.title, true, renderDetail(page, detail));
  }

  function shell(title, hasSwitch, main) {
    return `
      <div class="viewport">
        <div class="screen">
          ${renderHeader(title, hasSwitch)}
          ${main}
          ${renderFooter()}
        </div>
      </div>
    `;
  }

  function renderHeader(title, hasSwitch) {
    const select = hasSwitch ? `
      <label class="base-switch">
        <span>基地切换</span>
        <select id="pageSelect" aria-label="基地切换">
          ${ROUTES.map(route => `<option value="${route.file}" ${route.key === PAGE ? "selected" : ""}>${route.label}</option>`).join("")}
        </select>
      </label>
    ` : "";

    return `
      <header class="topbar">
        <a class="brand" href="index.html" aria-label="返回总览">
          <img src="AFAFA_logo.svg" alt="AFAFA Logo">
          <strong>AFAFA</strong>
        </a>
        <div class="title-frame">
          <i></i>
          <h1>${title}</h1>
          <i></i>
        </div>
        <div class="header-actions">
          <time id="clock">--</time>
          ${select}
        </div>
      </header>
    `;
  }

  function renderFooter() {
    return `
      <footer class="footbar">
        <span>${icon("shield")} 数据每 60 秒自动刷新</span>
        <span>数据来源：AFAFA 植物工厂物联平台</span>
        <span>如需帮助，请联系平台管理员</span>
      </footer>
    `;
  }

  function renderOverview() {
    return `
      <main class="main overview-grid">
        <section class="panel cluster-panel">
          ${sectionTitle("01", "基地集群总览")}
          <div class="base-grid">
            ${OVERVIEW_BASES.map(renderBaseCard).join("")}
          </div>
        </section>
        <aside class="overview-side">
          <section class="panel platform-panel">
            ${sectionTitle("02", "平台总体概览")}
            <div class="stat-grid">
              ${renderOverviewStat("grid", "在线基地", "4", "个", "全部在线 ↑", "mint", [6, 9, 8, 12, 10, 11, 15, 13, 16])}
              ${renderOverviewStat("gear", "平均设备效率", "87.6", "%", "较昨日 ↑ 2.8%", "blue", [8, 12, 9, 14, 13, 17, 15, 18, 20])}
              ${renderOverviewStat("leaf", "日总产出", "8.42", "吨", "较昨日 ↑ 6.3%", "violet", [4, 6, 5, 8, 9, 7, 12, 10, 13], true)}
              ${renderOverviewStat("recycle", "资源循环利用率", "76.3", "%", "较昨日 ↑ 1.9%", "cyan", [9, 10, 12, 11, 14, 13, 16, 15, 18])}
            </div>
          </section>
        </aside>
      </main>
    `;
  }

  function renderBaseCard(base) {
    return `
      <a class="base-card accent-${base.accent}" href="${base.file}">
        <div class="base-num">${base.no}</div>
        <div class="base-visual">
          <img src="${base.image}" alt="">
        </div>
        <div class="base-copy">
          <h2>${base.title}</h2>
          <span class="status-pill"><b></b>在线</span>
        </div>
        <div class="base-go">
          ${icon("arrow")}
          <small>进入详情</small>
        </div>
        <div class="base-metrics">
          ${base.stats.map(stat => `
            <div>
              <span class="mini-icon">${icon(stat.icon)}</span>
              <p>${stat.label}</p>
              <div class="metric-value"><strong>${stat.value}</strong><em>${stat.unit}</em></div>
            </div>
          `).join("")}
        </div>
      </a>
    `;
  }

  function renderOverviewStat(iconName, label, value, unit, delta, accent, points, bars) {
    return `
      <div class="overview-stat accent-${accent}">
        <div class="stat-icon">${icon(iconName)}</div>
        <p>${label}</p>
        <strong>${value}<em>${unit}</em></strong>
        <small>${delta}</small>
        ${bars ? miniBars(points, accent) : spark(points, accent)}
      </div>
    `;
  }

  function renderNote(iconName, title, text) {
    return `
      <div class="note-row">
        <span>${icon(iconName)}</span>
        <p><strong>${title}：</strong>${text}</p>
      </div>
    `;
  }

  function renderDetail(page, detail) {
    if (page === "beidahuang") return renderSeedling(detail);
    if (page === "shaanxi") return renderSweetPotato(detail);

    const production = detail.productionMode === "dual"
      ? renderDualProduction(detail)
      : renderSingleProduction(detail);

    return `
      <main class="main ${detail.layout}">
        ${production}
        ${renderEquipmentPanel()}
        ${renderEnvPanel(detail.envAreas)}
        ${renderEconomyPanel(detail.economy)}
      </main>
    `;
  }

  function renderDualProduction(detail) {
    return `
      <section class="panel production-panel">
        ${sectionTitle("01", "生产与订单管理")}
        <div class="zone-grid">
          ${detail.zones.map(renderZoneCard).join("")}
        </div>
      </section>
    `;
  }

  function renderZoneCard(zone) {
    return `
      <article class="zone-card accent-${zone.color}">
        <div class="zone-top">
          <img src="${zone.image}" alt="">
          <div class="zone-summary">
            <h3>${zone.name}</h3>
            <div class="storage-line">
              <span>种植库位占比</span>
              <strong>${zone.storage}<em>个</em> / ${zone.total}<em>个</em></strong>
            </div>
            <div class="storage-line">
              <span>库位占有率</span>
              <strong>${zone.occupancy}<em>%</em></strong>
            </div>
            ${progress(zone.occupancy)}
          </div>
        </div>
        <div class="production-row">
          ${miniMetric("leaf", "预计产量", "160", "kg")}
          ${miniMetric("tray", "实际产出量", "156", "kg")}
          ${miniMetric("clipboard", "产出批次", "12", "批")}
          ${ring(zone.quality, "合格率", zone.color)}
        </div>
        <div class="bar-chart compact">
          <h4>品种产出量 TOP10</h4>
          ${barChart(zone.top, zone.color)}
        </div>
      </article>
    `;
  }

  function renderSingleProduction(detail) {
    return `
      <section class="panel production-panel single">
        ${sectionTitle("01", "生产与订单管理")}
        <div class="single-production">
          <div class="factory-shot">
            <img src="${detail.factoryImage}" alt="">
          </div>
          <div class="single-data">
            <div class="storage-large">
              <span>种植库位占比</span>
              <strong>${detail.storage}<em>个</em> / ${detail.total}<em>个</em></strong>
              <p>库位占有率 <b>${detail.occupancy}%</b></p>
              ${progress(detail.occupancy)}
            </div>
            <div class="production-row">
              ${miniMetric("leaf", "预计产量", "160", "kg")}
              ${miniMetric("tray", "实际产出量", "156", "kg")}
              ${miniMetric("clipboard", "产出批次", "12", "批")}
              ${ring(detail.quality, "合格率", "mint")}
            </div>
            <div class="bar-chart">
              <h4>品种产出量 TOP10</h4>
              ${barChart(detail.top, "violet")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderEquipmentPanel() {
    return `
      <section class="panel equipment-panel">
        ${sectionTitle("02", "种植设备运行效率统计", "区域轮播")}
        <table class="equipment-table">
          <thead>
            <tr>
              <th>设备名称</th>
              <th>运行次数</th>
              <th>运行效率</th>
              <th>故障时间</th>
              <th>故障时长</th>
            </tr>
          </thead>
          <tbody>
            ${EQUIPMENT_ROWS.map(row => `
              <tr>
                <td><span>${icon(row.icon)}</span>${row.name}</td>
                <td><strong>${row.runs}</strong><em>${row.unit}</em></td>
                <td class="rate">${row.rate}%</td>
                <td class="${row.fault ? "warn" : ""}"><strong>${row.fault}</strong><em>次</em></td>
                <td class="${row.duration ? "warn" : ""}"><strong>${row.duration}</strong><em>min</em></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="panel-meta">数据每 60 秒自动刷新　|　数据来源：AFAFA 植物工厂物联平台</div>
      </section>
    `;
  }

  function renderEnvPanel(areas) {
    return `
      <section class="panel env-panel">
        ${sectionTitle("03", "环境数据监控")}
        <div class="env-layout">
          <div class="env-cards">
            ${areas.map(renderEnvCard).join("")}
          </div>
          ${renderMonitor("视频监控")}
        </div>
      </section>
    `;
  }

  function renderEnvCard(area) {
    return `
      <article class="env-card">
        <h3>${area.name}</h3>
        ${envMetric("thermometer", "温度 (℃)", area.temp, "violet")}
        ${envMetric("water", "湿度 (%)", area.humidity, "blue")}
        ${envMetric("co2", "CO₂浓度 (ppm)", area.co2, "mint")}
        ${envMetric("sun", "光照强度", area.light, "amber", "μmol/m²/s")}
      </article>
    `;
  }

  function renderMonitor(title) {
    return `
      <article class="monitor-card">
        <div class="monitor-head">
          <h3>${title}</h3>
          <span><b></b>实时</span>
        </div>
        <div class="video-grid">
          ${videoTile("assets/video-purple.png", "种植区 - 通道 01", true)}
          ${videoTile("assets/video-green.png", "育苗区 - 通道 03", true)}
        </div>
        <div class="carousel-dots"><b></b><i></i><i></i><i></i><i></i></div>
      </article>
    `;
  }

  function renderEconomyPanel(economy) {
    return `
      <section class="panel economy-panel">
        ${sectionTitle("04", "经济性指标")}
        <div class="economy-top">
          <div class="detail-list">
            <h3>${icon("bolt")} 能耗细分</h3>
            ${economy.energy.map(item => `<p><span>${item[0]}</span><strong>${item[1]}</strong></p>`).join("")}
          </div>
          <div class="detail-list">
            <h3>${icon("co2")} 气体代谢</h3>
            ${economy.gas.map(item => `<p><span>${item[0]}</span><strong>${item[1]}</strong></p>`).join("")}
          </div>
        </div>
        <div class="kpi-grid">
          ${economy.kpis.map(renderKpi).join("")}
        </div>
      </section>
    `;
  }

  function renderKpi(item) {
    return `
      <article class="kpi-card">
        <div class="kpi-head"><span>${icon(item.icon)}</span><p>${item.label}</p></div>
        <div class="kpi-value"><strong>${item.value}</strong><em>${item.unit}</em></div>
        ${item.delta ? `<small>${item.delta}</small>` : ""}
      </article>
    `;
  }

  function renderSeedling(detail) {
    return `
      <main class="main ${detail.layout}">
        ${renderOrderPanel("01", "订单排产与产量", detail.cropName)}
        ${renderSeedlingEnv(detail.envAreas)}
        ${renderTrackingPanel()}
        ${renderWideEconomy(detail.economyCards)}
      </main>
    `;
  }

  function renderOrderPanel(no, title, cropName, trayImage) {
    return `
      <section class="panel order-panel">
        ${sectionTitle(no, title)}
        <div class="order-body">
          <div class="order-summary">
            <div class="order-visual">
              ${trayImage ? `<img class="tray-shot" src="${trayImage}" alt="">` : `<span>${icon("clipboard")}</span>`}
            </div>
            <div class="order-numbers">
              <div class="order-number">
                <p>计划盘数</p>
                <div><strong>250,000</strong><em>盘数</em></div>
              </div>
              <div class="order-number">
                <p>实际盘数</p>
                <div><strong>238,000</strong><em>盘数</em></div>
              </div>
            </div>
          </div>
          <div class="order-health">
            <article class="order-rate-card">
              <div>
                <span>在架率</span>
                <strong>95.2%</strong>
              </div>
              ${progress(95.2)}
            </article>
            <article class="order-quality-card">
              <div class="month-count">
                <p>${cropName}</p>
                <strong>48</strong><em>批</em>
              </div>
              ${ring(99.1, "合格通过率", "mint")}
            </article>
          </div>
          <div class="order-batch-grid">
            <div>
              <span>本月计划</span>
              <strong>48</strong><em>批</em>
            </div>
            <div>
              <span>已完成</span>
              <strong>36</strong><em>批</em>
            </div>
            <div>
              <span>进行中</span>
              <strong>12</strong><em>批</em>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSeedlingEnv(areas) {
    return `
      <section class="panel seed-env-panel">
        ${sectionTitle("02", "环境数据监控")}
        <div class="seed-env-grid">
          <div class="seed-env-values">
            ${areas.map(renderEnvCard).join("")}
          </div>
          ${renderMonitor("视频监控")}
        </div>
      </section>
    `;
  }

  function renderTrackingPanel() {
    const steps = [
      ["播种", "04-18 08:00", "done"],
      ["覆土", "04-18 10:30", "done"],
      ["催芽", "04-18 16:00", "done"],
      ["出苗", "进行中", "active"],
      ["炼苗", "未开始", "todo"]
    ];
    return `
      <section class="panel tracking-panel">
        ${sectionTitle("03", "育秧节拍追踪")}
        <div class="tracking-summary">
          ${ring(76.3, "整体进度", "mint")}
          <div>
            <p>本月计划 <strong>48</strong> 批</p>
            <p>已完成 <strong>36</strong> 批</p>
          </div>
        </div>
        <div class="batch-select">当前批次 <span>第 36 批次 · 进行中</span></div>
        <div class="step-line">
          ${steps.map(step => `
            <div class="step ${step[2]}">
              <span>${icon(step[2] === "todo" ? "tray" : "sprout")}</span>
              <strong>${step[0]}</strong>
              <em>${step[1]}</em>
            </div>
          `).join("")}
        </div>
        <div class="week-bars">
          <h3>近 7 天育秧批次完成情况</h3>
          ${miniColumnChart([5, 6, 7, 6, 6, 6, 0], ["04-17", "04-18", "04-19", "04-20", "04-21", "04-22", "04-23"])}
        </div>
      </section>
    `;
  }

  function renderWideEconomy(cards, no) {
    return `
      <section class="panel wide-economy">
        ${sectionTitle(no || "04", "经济性指标")}
        <div class="wide-card-grid">
          ${cards.map(card => `
            <article class="wide-card accent-${card.accent}">
              <span>${icon(card.icon)}</span>
              <p>${card.label}</p>
              <strong>${card.value}</strong>
              <small>${card.delta}</small>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderSweetPotato(detail) {
    return `
      <main class="main ${detail.layout}">
        ${renderOrderPanel("01", "订单排产与产量", detail.cropName, detail.trayImage)}
        ${renderSeedlingEnv(detail.envAreas)}
        ${renderLabPanel(detail.labRows, "03", "实验中心观察指标")}
        ${renderWideEconomy(detail.economyCards, "04")}
      </main>
    `;
  }

  function renderLabPanel(rows, no, title) {
    return `
      <section class="panel lab-panel">
        ${sectionTitle(no || "04", title || "实验中心观察指标")}
        <table class="lab-table">
          <thead>
            <tr>
              <th>观察指标</th>
              <th>最新值</th>
              <th>趋势(7日)</th>
              <th>环比变化</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `
              <tr>
                <td><span>${icon(row.icon)}</span>${row.name}</td>
                <td><strong>${row.value}</strong></td>
                <td>${spark(row.trend, row.up ? "violet" : "mint")}</td>
                <td class="${row.up ? "danger" : "rate"}">${row.change}</td>
                <td class="status-good"><b></b>良好</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </section>
    `;
  }

  function sectionTitle(num, title, tag) {
    return `
      <div class="section-title">
        <span>${num}</span>
        <h2>${title}</h2>
        ${tag ? `<em>${tag}</em>` : ""}
      </div>
    `;
  }

  function miniMetric(iconName, label, value, unit) {
    return `
      <div class="mini-metric">
        <span>${icon(iconName)}</span>
        <p>${label}</p>
        <div class="mini-value"><strong>${value}</strong><em>${unit}</em></div>
      </div>
    `;
  }

  function envMetric(iconName, label, value, accent, unit) {
    return `
      <div class="env-metric accent-${accent}">
        <span>${icon(iconName)}</span>
        <p>${label}${unit ? `<small>${unit}</small>` : ""}</p>
        <strong>${value}</strong>
      </div>
    `;
  }

  function videoTile(src, label, live) {
    return `
      <figure class="video-tile">
        <img src="${src}" alt="">
        ${live ? "<b>LIVE</b>" : ""}
        <figcaption>${label}</figcaption>
      </figure>
    `;
  }

  function ring(value, label, accent) {
    return `
      <div class="ring-wrap accent-${accent}" style="--p:${value}">
        <div class="ring">
          <strong>${value}<em>%</em></strong>
        </div>
        <span>${label}</span>
      </div>
    `;
  }

  function progress(value) {
    return `<div class="progress"><span style="width:${value}%"></span></div>`;
  }

  function barChart(items, accent) {
    const max = Math.max(...items.map(item => item[1]));
    return items.map((item, index) => `
      <div class="bar-row accent-${accent}">
        <span>${index + 1}</span>
        <p>${item[0]}</p>
        <div><i style="width:${(item[1] / max) * 100}%"></i></div>
        <em>${item[1].toFixed(1)}</em>
      </div>
    `).join("");
  }

  function spark(points, accent) {
    const max = Math.max(...points);
    const min = Math.min(...points);
    const range = Math.max(1, max - min);
    const coords = points.map((point, index) => {
      const x = (index / (points.length - 1)) * 100;
      const y = 36 - ((point - min) / range) * 30;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
    return `
      <svg class="spark accent-${accent}" viewBox="0 0 100 42" preserveAspectRatio="none">
        <polyline points="${coords}"></polyline>
      </svg>
    `;
  }

  function miniBars(points, accent) {
    const max = Math.max(...points);
    return `
      <div class="mini-bars accent-${accent}">
        ${points.map(point => `<i style="height:${Math.max(12, (point / max) * 100)}%"></i>`).join("")}
      </div>
    `;
  }

  function miniColumnChart(values, labels) {
    const max = Math.max(...values);
    return `
      <div class="column-chart">
        ${values.map((value, index) => `
          <div class="column">
            <em>${value}</em>
            <i style="height:${value === 0 ? 2 : (value / max) * 100}%"></i>
            <span>${labels[index]}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function icon(name) {
    return ICONS[name] || ICONS.grid;
  }

  function bindPage() {
    const select = document.getElementById("pageSelect");
    if (select) {
      select.addEventListener("change", () => {
        window.location.href = select.value;
      });
    }
  }

  function updateClock() {
    const node = document.getElementById("clock");
    if (!node) return;
    const now = new Date();
    const pad = value => String(value).padStart(2, "0");
    const week = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][now.getDay()];
    node.textContent = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${week}`;
  }

  function resizeStage() {
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    document.documentElement.style.setProperty("--scale", Math.max(0.1, scale));
  }
})();
