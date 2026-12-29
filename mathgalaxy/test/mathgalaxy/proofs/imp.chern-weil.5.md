# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

展开 $F=\mathrm dA+A\wedge A$ 得 $\mathrm dF=F\wedge A-A\wedge F$。当 $m>0$ 时，取 $P(\sum t_iX_i)$ 中 $t_1\cdots t_m$ 的系数除以 $m!$ 得对称多线性型，对角限制恰为 $P$。对 $P(F,\ldots,F)$ 求微分得到依次把某个 $F$ 换成 $\mathrm dF$ 的和；把 $A$ 展开为常矩阵乘标量一形式的和，逐个常矩阵 $C$ 看，这恰由同时以 $\exp(tC)$ 共轭所有输入的不变性在零点求导而消失。这里 $F$ 的偶次数保证移出标量一形

> 续见 proofs/imp.chern-weil.6.md
