# 按每点附近的有限多个分量选取加细
`imp.paracompact-cech-vanishing` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.cech-complex` Čech 复形 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失

**缩小覆盖。** 给定开覆盖 $(U_i)_{i\in I}$ 和 $p$ 次上链 $c$，$p\ge0$。由 `thm.paracompact-hausdorff-normal`，$X$ 正则，在每点取闭包含于某个 $U_i$ 的开邻域，再取这族邻域的局部有限开加细 $(V_j)_{j\in J}$。于是可选 $\rho:J\to I$ 使 $\overline{V_j}\subseteq U_{\rho(j)}$。

> 续见 proofs/imp.paracompact-cech-vanishing.3.md
