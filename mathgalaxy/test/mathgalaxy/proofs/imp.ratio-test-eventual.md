# 与几何级数比较；发散时通项不趋于零
`imp.ratio-test-eventual` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `def.limsup-liminf` 数列的上、下极限 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `thm.series-linearity` 收敛级数的线性组合 + `thm.series-term-zero` 级数收敛的必要条件 → `prop.ratio-test-eventual` 比值判别法（最终控制与上下极限形式）

有限多项不影响级数的敛散。

**1.** 对 $n\ge N$ 归纳得 $u_n\le q^{n-N}u_N=Cq^{n}$，其中 $C=u_Nq^{-N}>0$。由 `thm.geometric-series`，$\sum q^n$ 收敛；在 `thm.series-linearity` 中取第一个级数为 $\sum q^n$、系数为 $C$、第二项系数为 $0$，得 $\sum Cq^n$ 收敛（去掉下标 $0$ 的首项只使部分和相差一个常数）；由比较判别法，$\sum u_n$ 收敛。

**2.** 对 $n\ge N$ 有 $u_{n+1}\ge u_n$，故 $u_n\ge u_N>0$，通项不趋于 $0$；由 `thm.series-term-zero`，$\sum u_n$ 发散。

> 续见 proofs/imp.ratio-test-eventual.2.md
