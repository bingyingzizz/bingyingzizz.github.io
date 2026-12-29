# 从第二纲得到闭包中的球，再逐次逼近得到像中的球
`imp.fa-openmap` · 推出 · strong 边 · 根 `../`

`def.banach-space` Banach 空间 + `thm.baire` Baire 纲定理 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 + `def.closure` 拓扑闭包 + `def.norm` 范数 → `thm.open-mapping-banach` 开映射定理（Banach 版）

由 $u(E)=\bigcup_{k\ge1}u(kB_E)$ 和第一纲集的定义，至少有一个 $u(kB_E)$ 在 $F$ 中不是无处稠密集。按无处稠密的定义，有开球 $B(y_0,\delta)\subseteq\overline{u(kB_E)}$。若 $\|z\|<\delta$，则 $y_0+z$ 和 $y_0$ 都能用 $u(kB_E)$ 中的点逼近。任给正数 $t$，用像中两点分别将它们逼近到误差小于 $t/2$。由三角不等式和线性，这两点的差属于 $u(2kB_E)$，与 $z$ 的距离小于 $t$。由线性，取 

> 续见 proofs/imp.fa-openmap.3.md
