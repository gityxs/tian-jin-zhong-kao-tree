// ============================================================
// 考试快捷交卷：在长试卷页面固定显示「交卷」按钮
// ============================================================

function examQuickSubmitHTML(id) {
	return "<button class='examQuickSubmit' onclick=\"buyBuyable('E', " + id + "); updateTabFormats(); updateTemp();\">交卷</button>";
}

function addExamQuickSubmit(tab, id, active) {
	let format = layers.E.tabFormat[tab];
	if (!format || !Array.isArray(format.content)) return;
	format.content.unshift(["display-text", function () {
		if (!active()) return "";
		return examQuickSubmitHTML(id);
	}]);
}

addExamQuickSubmit("Chinese", 51, function () {
	return player.E.inChinese.gte(1) && player.E.inZuowen.lt(1);
});
addExamQuickSubmit("English", 116, function () {
	return player.E.inEnglish.gte(1) && !player.E.completedEnglish;
});
addExamQuickSubmit("历史", 350, function () {
	return player.E.inHistory.gte(1);
});
addExamQuickSubmit("地理", 450, function () {
	return player.E.inGeo.gte(1);
});
