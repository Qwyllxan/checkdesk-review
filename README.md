# CheckDesk · 引用核对台

**[打开核对台 →](https://qwyllxan.github.io/checkdesk-review/)**　·　[下载离线版](https://github.com/Qwyllxan/checkdesk-review/archive/refs/heads/main.zip)　·　[产品决策复盘](docs/product-decision.md)

把引文和原文放在一起，逐条核对差异，记录复核结论并导出 CSV。页面内置 12 条虚构样本，也可以新建条目粘贴文本。所有编辑仅保留在本页内存中，刷新或退出前请导出。

## 从一条改动开始

1. 点击「新建核对」。引文填 `covered for fire and theft`，原文填 `covered for fire or theft`。
2. 查看 and 与 or 的差异，选择复核结论，填写复核人和理由，签字并导出。
3. 回到该条修改原文，原签字失效。未签字的条目在导出时不会附上复核人姓名。

网页版覆盖引文提取后的核对环节。按空白分词，突出首尾共同部分之间的差异。签字用于记录操作，不具备身份认证功能。下载后解压，直接打开 index.html。

## 开发与验收

[界面](index.html) · [队列及导出](desk.js) · [差异算法](core.js) · [虚构样本](tasks.js) · [自动化测试](test.js)

Node.js 20+ 运行 `node --test test.js`。另有[检索路径对照](bench.html)和[测试记录](bench.json)。12 条模拟任务中预设 8 条正确定位，1 条错误定位和 3 条无候选，核查并导出的操作数从 37 次降至 21 次。对照实验仅测界面操作成本。
