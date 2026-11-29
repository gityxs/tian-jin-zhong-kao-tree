// ============================================================
// 成就幕：剧情 + 7 个成就 = 一幕
// 42 幕正常成就 + 1.8e308 隐藏幕
// ============================================================

const ACT_STORY_LIST = [
	{ title: "第一幕 · 从零开始", text: "百日誓师的第二天，你把书桌清空，只留下最薄的一本练习册。你没有立刻变成好学生，只是第一次没有把“明天再开始”说出口。" },
	{ title: "第二幕 · 第一行笔记", text: "你开始抄下老师重复最多的那句话。字迹还歪，重点也抓不准，但笔记本上终于有了属于你的第一行。" },
	{ title: "第三幕 · 字词的地基", text: "字音、字形、词语、病句，这些原本最枯燥的小题，被你一页页整理成表格。地基很慢，却开始承重。" },
	{ title: "第四幕 · 阅读的纹理", text: "你不再只看文章讲了什么，而是寻找它在哪儿转折、在哪儿埋伏笔。阅读题第一次像一张可以拆开的地图。" },
	{ title: "第五幕 · 名著的入口", text: "你从一本名著的第一页读起，人物关系画了又改。那些遥远的故事，慢慢和你自己的三年产生了关系。" },
	{ title: "第六幕 · 英语的早读", text: "清晨的教室里，你跟着录音一遍遍读单词。发音还不标准，但耳朵已经开始认得那些反复出现的音节。" },
	{ title: "第七幕 · 听力里的词", text: "某天听力材料里跳出一个你昨天刚背过的词。你第一次觉得，英语不是完全陌生的噪音。" },
	{ title: "第八幕 · 语法的骨架", text: "时态、从句、被动语态，你把它们拆成一根根骨架。句子仍然会错，但错得越来越有理由。" },
	{ title: "第九幕 · 完形与阅读", text: "你开始先读全文，再回头填词；开始从上下文里找线索，而不是只盯着一个空。" },
	{ title: "第十幕 · 作文的第一稿", text: "第一篇作文写得很慢，删改的痕迹比正文还多。你把它收进文件夹，决定下一篇一定要少改一点。" },
	{ title: "第十一幕 · 修改与灵感", text: "你学会把好句子抄下来，也学会在写完后回头删掉多余的话。作文开始有了自己的呼吸。" },
	{ title: "第十二幕 · 语文的后期", text: "阅读、文言文、综合性学习、名著，你不再按题型割裂地学，而是试着把它们放回同一张语文地图。" },
	{ title: "第十三幕 · 英语的后期", text: "单词、语法、完形、阅读、写作，英语的各个部分开始互相供血。你不再害怕长文章，而是先找它的骨架。" },
	{ title: "第十四幕 · 政治的框架", text: "道德、法治、国情、时政，你开始用关键词搭框架。材料题不再是抄材料，而是先判断它在问什么。" },
	{ title: "第十五幕 · 历史的时间线", text: "你把朝代、事件、人物排成一条长长的时间轴。原本孤立的年份，开始有了前因后果。" },
	{ title: "第十六幕 · 地理的地图册", text: "地图册被你翻得起了毛边。比例尺、等高线、气候图、区域位置，慢慢在脑子里拼成一张完整的地图。" },
	{ title: "第十七幕 · 物理的公式", text: "速度、密度、力、功、功率、欧姆定律，你把公式写在卡片上。每用一次，公式就少一点陌生。" },
	{ title: "第十八幕 · 化学的方程式", text: "元素符号、化学式、方程式、实验现象，你开始用另一套语言描述世界。配平成功的那一刻，像解开一个小谜题。" },
	{ title: "第十九幕 · 生物的细胞", text: "细胞、遗传、生态、人体，你第一次意识到，生物不是一堆名词，而是一套正在运转的系统。" },
	{ title: "第二十幕 · 跑道上的风", text: "体育训练结束，你弯着腰喘气。成绩还没有明显变化，但你记住了风从耳边过去的声音。" },
	{ title: "第二十一幕 · 物理实验", text: "你开始关心实验步骤和误差，而不只是最后那个数字。物理从纸面走进了手边。" },
	{ title: "第二十二幕 · 化学实验", text: "试管、酒精灯、pH 试纸，你学会先观察再结论。化学实验记录本上，多了几页亲手写下的现象。" },
	{ title: "第二十三幕 · 生物实验", text: "显微镜下的视野很小，却让你看见了一个完整的世界。你开始把生态和人体放在一起理解。" },
	{ title: "第二十四幕 · 材料与观点", text: "历史、地理、政治的材料题摆在一起。你学会先找观点，再用材料证明，而不是把材料原样抄回去。" },
	{ title: "第二十五幕 · 史地综合", text: "时间轴和地图叠在一起，你开始用“什么时候、在哪里、为什么”三个问题看世界。" },
	{ title: "第二十六幕 · 跨学科", text: "语文的阅读帮助历史，数学的比例帮助地理，化学的实验帮助生物。知识第一次连成一张网。" },
	{ title: "第二十七幕 · 综合素质", text: "综合素质页上的联动等级一点点上升。你不再只练一科，而是让不同学科互相拉动。" },
	{ title: "第二十八幕 · 数学理论", text: "数学理论层像一条安静的暗线。它不直接出现在试卷上，却在比例、图像和计算里处处留下影子。" },
	{ title: "第二十九幕 · 考试策略", text: "你开始研究先做哪道题、遇到不会的题如何跳过、最后十分钟检查什么。考试不只是知识，也是节奏。" },
	{ title: "第三十幕 · 自动化", text: "自动学习、自动解题、自动整理，你把手动重复的部分交给系统。时间被省下来，用在更难的题上。" },
	{ title: "第三十一幕 · 经验与挑战", text: "一次次挑战失败又重来，经验条缓慢上涨。你学会把失败当成下一次尝试的起点。" },
	{ title: "第三十二幕 · 排行榜", text: "排行榜上的名次开始变化。你不再只盯着最上面，而是先看自己比昨天前进了多少。" },
	{ title: "第三十三幕 · 里程碑 I", text: "第一个里程碑亮起时，你截了图。那不是一个巨大的数字，却证明你确实走过了一段路。" },
	{ title: "第三十四幕 · 里程碑 II", text: "里程碑越来越多，成长档案越来越厚。你开始相信，积累不是看不见的。" },
	{ title: "第三十五幕 · 高分训练", text: "训练单次成绩逼近高分区。你不再满足于“会做”，开始要求自己“做对、做快、做稳”。" },
	{ title: "第三十六幕 · 高难题目", text: "压轴题仍然会卡住你，但你已经愿意在草稿纸上多写几步。难题不再是放弃的理由，而是拆解的对象。" },
	{ title: "第三十七幕 · 满分边缘", text: "你开始为一两分的失误复盘。满分还很远，但你已经能看见它旁边的路。" },
	{ title: "第三十八幕 · 中考模拟", text: "模拟考的成绩单发下来，你没有先看排名，而是先看错题。那些红笔标记，比分数更接近下一次进步。" },
	{ title: "第三十九幕 · 中考冲刺", text: "倒计时越来越小，你把计划表贴到墙上。每天完成一项，就划掉一项，纸面越来越满，心里越来越静。" },
	{ title: "第四十幕 · 中考前夜", text: "准考证、2B 铅笔、黑色签字笔、橡皮。你把书包整理了一遍又一遍，然后关灯，告诉自己已经准备得够久了。" },
	{ title: "第四十一幕 · 走进考场", text: "考场门口排着长队。你回头看了一眼来时的路，深吸一口气，走进属于自己的那一页。" },
	{ title: "第四十二幕 · 等待成绩", text: "最后一科交卷，铃声响起。你走出考场，阳光有些刺眼。成绩还没出来，但你已经不是当初那个倒数第一。" },
];

const HIDDEN_ACT_STORY = {
	title: "1.8e308 幕 · 折叠页",
	text: "这一页不在正常目录里。只有翻过第四十二幕的人，才会在页码的尽头看到它。六个被折进书页夹层的成就安静地躺着，像是作者留给后来者的暗号。"
};

const ACT_ALL_IDS = Object.keys(layers.A.achievements)
	.filter(function (id) { return /^\d+$/.test(id); })
	.map(Number)
	.sort(function (a, b) { return a - b; });

const ACT_HIDDEN_IDS = ACT_ALL_IDS.slice(-6);
const ACT_NORMAL_IDS = ACT_ALL_IDS.slice(0, -6);
const ACT_GROUPS = [];
for (let i = 0; i < ACT_NORMAL_IDS.length; i += 7) {
	ACT_GROUPS.push(ACT_NORMAL_IDS.slice(i, i + 7));
}

const HIDDEN_ACT_INDEX = ACT_GROUPS.length;

function achievementActPage() {
	let page = Number(player.A.actPage);
	if (!isFinite(page)) page = 0;
	return Math.max(0, Math.min(HIDDEN_ACT_INDEX, Math.floor(page)));
}

function setAchievementAct(page) {
	player.A.actPage = Math.max(0, Math.min(HIDDEN_ACT_INDEX, Math.floor(page)));
	updateTabFormats();
	needCanvasUpdate = true;
}

function currentActIDs() {
	let page = achievementActPage();
	return page === HIDDEN_ACT_INDEX ? ACT_HIDDEN_IDS : ACT_GROUPS[page];
}

function currentActStory() {
	let page = achievementActPage();
	return page === HIDDEN_ACT_INDEX ? HIDDEN_ACT_STORY : ACT_STORY_LIST[page] || { title: "第 " + (page + 1) + " 幕", text: "" };
}

function actHeaderHTML() {
	let page = achievementActPage();
	let story = currentActStory();
	let id = page === HIDDEN_ACT_INDEX ? "1.8e308" : String(page + 1);
	let total = HIDDEN_ACT_INDEX + 1;
	let done = currentActIDs().filter(function (id) { return hasAchievement("A", id); }).length;
	let title = story.title.replace(/^第[^·]+幕 · /, "").replace(/^1\.8e308 幕 · /, "");
	return "<h2 style='color:#FFD700'>第 " + id + " 幕 · " + title + "</h2>" +
		"<div style='font-size:16px'>本幕成就：<b style='color:#FF66FF'>" + done + "</b> / " + currentActIDs().length +
		" · 总成就：<b style='color:#FF66FF'>" + player.A.Goals + "</b> / " + moreTotalAchievements() + "</div>";
}

function actStoryHTML() {
	let story = currentActStory();
	return "<div class='actStoryBox'>" + story.text + "</div>";
}

function actNavHTML() {
	let page = achievementActPage();
	let prev = page > 0 ? "<button class='actNavButton' onclick=\"setAchievementAct(" + (page - 1) + ")\">← 上一幕</button>" : "";
	let next = page < HIDDEN_ACT_INDEX ? "<button class='actNavButton' onclick=\"setAchievementAct(" + (page + 1) + ")\">" + (page === HIDDEN_ACT_INDEX - 1 ? "翻到 1.8e308 幕 →" : "下一幕 →") + "</button>" : "";
	let first = page > 0 ? "<button class='actNavButton' onclick=\"setAchievementAct(0)\">回到第一幕</button>" : "";
	return "<div class='actNav'>" + first + prev + "<span>第 " + (page === HIDDEN_ACT_INDEX ? "1.8e308" : page + 1) + " / " + (HIDDEN_ACT_INDEX + 1) + " 幕</span>" + next + "</div>";
}

layers.A.tabFormat["幕"] = {
	content: function () {
		return [
			["display-text", actHeaderHTML()],
			["display-text", actStoryHTML()],
			["row", currentActIDs().map(function (id) { return ["achievement", id]; })],
			["display-text", actNavHTML()],
		];
	},
	buttonStyle: { "border-color": "#FFD700", "background-color": "#3A2A00" },
};

// 新的「幕」页面已经包含全部成就，移除重复的分类成就页。
[
	"物理 / 体育",
	"化学",
	"生物",
	"政治",
	"历史",
	"地理",
	"综合素质",
	"理科训练",
	"文科训练",
	"学科能力",
	"考试进阶",
	"进阶收集",
	"数学 / 策略 / 自动化",
	"经验 / 排行榜",
	"语文 / 中考 / 英语",
	"全局里程碑",
].forEach(function (tab) {
	delete layers.A.tabFormat[tab];
});

const oldAStartData = layers.A.startData;
layers.A.startData = function () {
	let data = oldAStartData();
	data.actPage = 0;
	return data;
};
