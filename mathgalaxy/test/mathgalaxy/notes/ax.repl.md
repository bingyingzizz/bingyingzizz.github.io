# 替换公理模式　`ax.repl`　·　说明
根 `../`

替换公理模式是从 Zermelo 集合论 $Z$ 到 ZF 的关键补充。与 `ax.sep` 一样，「对每个公式」是元语言中的说法。

这里的函数关系允许部分定义。若某个 $x\in A$ 没有对应的 $y$，它对像没有贡献。因而可直接推出分离公理模式，见 `imp.repl-to-sep`。若改为要求每个 $x\in A$ 都有对应的 $y$，还须另加条件，见 `prop.replacement-forms`。

单值条件写成对所有 $x$ 成立。若只知道 $\varphi$ 在 $A$ 上单值，可改用公式 $x\in a\wedge\varphi(x,y,p)$，再把新参数 $a$ 取为 $A$。
