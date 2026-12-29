# 从第二纲得到闭包中的球，再逐次逼近得到像中的球
`imp.fa-openmap` · 推出 · strong 边 · 根 `../`

`def.banach-space` Banach 空间 + `thm.baire` Baire 纲定理 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 + `def.closure` 拓扑闭包 + `def.norm` 范数 → `thm.open-mapping-banach` 开映射定理（Banach 版）

列。由于 $E$ 是 Banach 空间，且 $B_E$ 闭，$(s_n)$ 收敛到某个 $x\in B_E$。有界线性算子连续，故 $u(x)=\lim_n u(s_n)=\lim_n(y-z_n)=y$。所以 $c=r/2$ 满足 $cB_F\subseteq u(B_E)$。

> 续见 proofs/imp.fa-openmap.6.md
