# 把正测度集拉回到零集的子集
`imp.lebesgue-composition` · 推出 · strong 边 · 根 `../`

`def.lebesgue-measurable` Lebesgue 可测 + `thm.completion` 测度完备化定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `prop.measure-basic` 测度的基本性质 + `ax.choice` 选择公理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.monotone-inverse` 反函数连续 → `ex.lebesgue-composition` 连续内函数与 Lebesgue 可测外函数的复合反例

$h(x)=(x+F(x))/2$ 连续严格递增且两端点不动，故由 `thm.monotone-inverse` 知它是 $[0,1]$ 的自同胚。每个被删开区间上的 $F$ 恒定，故其像长减半。像区间两两不交，恰好组成 $h(C)$ 的补，故 $m(h(C))=1/2$。

> 续见 proofs/imp.lebesgue-composition.3.md
