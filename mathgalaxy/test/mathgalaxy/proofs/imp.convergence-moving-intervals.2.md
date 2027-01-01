# 比较区间长度、函数高度与每点被覆盖的次数
`imp.convergence-moving-intervals` · 推出 · strong 边 · 根 `../`

`def.uniform-convergence` 一致收敛 + `def.ae-convergence` 几乎处处收敛 + `def.almost-uniform-convergence` 近一致收敛 + `def.convergence-in-measure` 依测度收敛 + `def.convergence-modes` L¹ 收敛 + `def.integral-simple` 简单函数的积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.lp-norm` L^p 空间与（拟）范数 → `prop.convergence-counterexamples` 四个标准反例

**(iii)** 除原点外，各点最终取值为零。任给 $\delta>0$，当 $n>\delta$ 时超水平集长度为 $1/n$。若可积函数 $g$ 满足每个 $f_n\le g$ 几乎处处成立，取 $n=2^k$，便知 $g\ge2^k$ 在 $(2^{-k-1},2^{-k}]$ 上几乎处处成立。这些区间两两不交，对前 $K$ 段组成的简单函数积分得 $\int|g|\ge K/2$。$K$ 任意，矛盾。

> 续见 proofs/imp.convergence-moving-intervals.3.md
