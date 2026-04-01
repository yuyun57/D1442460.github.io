// 占卜資料庫，集中整理於此方便後續修改與擴充
const fortunesData = [
    {
        name: "大吉",
        type: "💼 事業",
        description: "你的努力即將被看見，近期將迎來升職、加薪或重要專案成功的絕佳機會。保持積極的心態，準備迎接豐收。",
        quote: "「把握當下，大膽展現自己！」"
    },
    {
        name: "中吉",
        type: "📚 學業",
        description: "學習狀態漸入佳境，思路清晰。即使遇到難題也能靈光一閃、迎刃而解，考運或學習效率都相當不錯。",
        quote: "「穩紮穩打，每天的累積都會發光。」"
    },
    {
        name: "大吉",
        type: "💖 愛情",
        description: "桃花運爆棚！單身者極大機率遇見令人心動的對象；有伴侶者感情將迅速升溫，充滿驚喜與甜蜜。",
        quote: "「敞開心扉，迎接美好的相遇與降臨。」"
    },
    {
        name: "吉",
        type: "💰 金錢",
        description: "財神爺悄悄靠近，可能會有意外之財降臨，或是之前的投資、理財開始有了令人滿意的實質回報。",
        quote: "「理智規劃，讓好運持續為你帶來豐盛。」"
    },
    {
        name: "平",
        type: "⚖️ 工作",
        description: "職場生活平穩無波，這正是適合進修、充實自我的沉澱期。別急躁，累積實力等待下一個爆發的契機。",
        quote: "「靜水流深，厚積薄發才是王道。」"
    },
    {
        name: "小吉",
        type: "🎯 學業",
        description: "雖然前進的道路上有些小波折，但只要堅持下去不放棄，轉角處會有意想不到的深刻理解與收穫。",
        quote: "「每一滴汗水，都在為未來的自己鋪路。」"
    },
    {
        name: "吉",
        type: "🤝 人際",
        description: "近期與人相處融洽，容易吸引到志同道合的朋友，這些貴人將在未來的日子裡提供你巨大的幫助與指引。",
        quote: "「真誠做自己，就是最迷人的吸引力。」"
    },
    {
        name: "大吉",
        type: "🌟 整體",
        description: "星象排列出最完美的角度！所有好運齊聚一身，無論做什麼都如有神助，是設定大目標並大展身手的好時機。",
        quote: "「運氣來了，擋都擋不住！放手去做吧！」"
    },
    {
        name: "小凶",
        type: "🌧️ 愛情",
        description: "溝通容易產生小誤會或摩擦，多點耐心聆聽對方的真實想法，並給予彼此一些喘息的空間會好很多。",
        quote: "「溫柔與真誠，是解開所有結的最好解藥。」"
    },
    {
        name: "平吉",
        type: "🧘‍♂️ 狀態",
        description: "身心狀態正在慢慢恢復平衡，適合放慢腳步，做些讓自己開心的事。好好照顧自己，好運自然會靠近。",
        quote: "「溫柔對待自己，是世上最棒的魔法。」"
    }
];

// 取得 DOM 元素
const startSection = document.getElementById('start-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const card = document.querySelector('.card');

const fortuneType = document.getElementById('fortune-type');
const fortuneLevel = document.getElementById('fortune-level');
const fortuneDesc = document.getElementById('fortune-desc');
const fortuneQuote = document.getElementById('fortune-quote');

// 延遲工具函數 (用於製作等待動畫感)
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 抽取運勢邏輯
async function drawFortune() {
    // 隱藏開始按鈕區域
    startSection.classList.remove('active');
    setTimeout(() => startSection.style.display = 'none', 500);
    
    await sleep(500);
    
    // 顯示結果區域 (初始狀態為抽取中)
    resultSection.style.display = 'flex';
    // 觸發重新渲染以播放動畫
    void resultSection.offsetWidth;
    resultSection.classList.add('active');
    
    // 初始化卡片為「占卜中」狀態的視覺
    fortuneType.textContent = "星象解讀中...";
    fortuneLevel.textContent = "🔮";
    fortuneLevel.classList.remove('level-aura');
    fortuneDesc.textContent = "匯聚宇宙能量中，請在心中默念您的願望...";
    fortuneQuote.textContent = "";
    card.classList.remove('show');
    
    // 模擬神秘占卜的等待時間
    await sleep(1500);
    
    // 從資料庫中隨機選出一個結果
    const randomIndex = Math.floor(Math.random() * fortunesData.length);
    const result = fortunesData[randomIndex];
    
    // 更新畫面上顯示的結果
    fortuneType.textContent = result.type;
    fortuneLevel.textContent = result.name;
    fortuneLevel.classList.add('level-aura'); // 增加發光效果
    fortuneDesc.textContent = result.description;
    fortuneQuote.textContent = result.quote;
    card.classList.add('show'); // 增加背景旋轉效果
}

// 重新占卜邏輯
function resetAndDraw() {
    resultSection.classList.remove('active');
    setTimeout(() => {
        resultSection.style.display = 'none';
        startSection.style.display = 'flex';
        void startSection.offsetWidth;
        startSection.classList.add('active');
    }, 500);
}

// 綁定按鈕事件
drawBtn.addEventListener('click', drawFortune);
redrawBtn.addEventListener('click', resetAndDraw);

// --- 附加功能：星空 Canvas 背景特效 ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

// 初始化 Canvas 大小與粒子
function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];
    
    // 根據螢幕尺寸決定粒子密集度
    const particleCount = Math.floor((width * height) / 10000); 
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.5,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random()
        });
    }
}

// 繪製與更新粒子動畫
function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    
    particles.forEach(p => {
        p.y -= p.speed; // 向上飄動
        p.opacity += (Math.random() - 0.5) * 0.05; // 輕微閃爍
        
        // 限制透明度範圍
        if (p.opacity > 1) p.opacity = 1;
        if (p.opacity < 0.2) p.opacity = 0.2;
        
        // 如果飄出上方邊界，從底部重新產生
        if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
        }
        
        // 畫出粒子
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity * 0.5})`; // 帶點金色的星光
        ctx.fill();
    });
    
    requestAnimationFrame(animateParticles);
}

// 視窗大小改變時重新計算
window.addEventListener('resize', initCanvas);

// 啟動背景動畫
initCanvas();
animateParticles();
