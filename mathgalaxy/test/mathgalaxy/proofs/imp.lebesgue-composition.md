# 把正测度集拉回到零集的子集
`imp.lebesgue-composition` · 推出 · strong 边 · 根 `../`

`def.lebesgue-measurable` Lebesgue 可测 + `thm.completion` 测度完备化定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `prop.measure-basic` 测度的基本性质 + `ax.choice` 选择公理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.monotone-inverse` 反函数连续 → `ex.lebesgue-composition` 连续内函数与 Lebesgue 可测外函数的复合反例

在 $[0,1]$ 中逐次删去每个剩余闭区间的开中三分之一，余下 Cantor 集 $C$ 的测度为 $\lim_n(2/3)^n=0$。从恒等函数开始，在每个剩余区间上将原来的线性增长平均分给左右两段，中段改为常值，已删区间的函数值不变。第 $n$ 层每段的纵向增量为 $2^{-n}$，以后各次修改在该段内都不超出原端点值，故一致收敛到连续非减函数 $F$，端点值为 $0,1$。

> 续见 proofs/imp.lebesgue-composition.2.md
