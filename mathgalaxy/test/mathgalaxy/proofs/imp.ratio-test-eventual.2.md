# 与几何级数比较；发散时通项不趋于零
`imp.ratio-test-eventual` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `def.limsup-liminf` 数列的上、下极限 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `thm.series-linearity` 收敛级数的线性组合 + `thm.series-term-zero` 级数收敛的必要条件 → `prop.ratio-test-eventual` 比值判别法（最终控制与上下极限形式）

**3.** 若 $\limsup D_n<1$，取 $q\in(0,1)$ 满足 $\limsup D_n<q$。由上极限的定义，存在 $N$ 使 $\sup_{k\ge N}D_k<q$，归入情形 1。若 $\liminf D_n>1$，同理存在 $N$ 使 $\inf_{k\ge N}D_k>1$，归入情形 2。∎
