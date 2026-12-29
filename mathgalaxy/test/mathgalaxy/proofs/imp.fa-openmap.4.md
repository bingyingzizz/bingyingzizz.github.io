# 从第二纲得到闭包中的球，再逐次逼近得到像中的球
`imp.fa-openmap` · 推出 · strong 边 · 根 `../`

`def.banach-space` Banach 空间 + `thm.baire` Baire 纲定理 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 + `def.closure` 拓扑闭包 + `def.norm` 范数 → `thm.open-mapping-banach` 开映射定理（Banach 版）

**在像中找球。** 对 $\|y\|<r$ 作构造。令 $z_0=y$，若 $\|z_{n-1}\|<2^{1-n}r$，则由上式缩放 $2^{-n}$ 得 $z_{n-1}\in\overline{u(2^{-n}B_E)}$。可取 $x_n$ 使
$$\|x_n\|\le2^{-n},\qquad z_n=z_{n-1}-u(x_n),\qquad\|z_n\|<2^{-n}r.$$
对满足这些条件的有限初段应用依赖选择原理，得到整个序列。令 $s_n=\sum_{j=1}^n x_j$。由几何级数求和公式，$\|s_n\|\le1$，且 $m>n$ 时 $\|s_m-s_n\|\le2^{-n}$。因此 $(s_n)$ 是 Cauchy 

> 续见 proofs/imp.fa-openmap.5.md
