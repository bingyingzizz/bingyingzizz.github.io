# 在同伦参数网格中比较闭折线并抵消共边
`imp.holomorphic-integral-homotopy` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.holomorphic-integral-homotopy` 全纯积分的同伦不变性

一半。若 $\Omega=\mathbb C$ 则取 $\delta=1$。由 `thm.uniform-continuity-compact`，$H$ 一致连续；取正整数 $n$ 使参数两坐标差均不超过 $1/n$ 时，像点距离小于 $\delta$。记 $t_k=k/n$、$s_j=j/n$、$p_{j,k}=H(t_k,s_j)$，则圆盘 $D_{j,k}=D(p_{j,k},\delta)$ 包含于 $\Omega$。

> 续见 proofs/imp.holomorphic-integral-homotopy.4.md
