# 从第二纲得到闭包中的球，再逐次逼近得到像中的球
`imp.fa-openmap` · 推出 · strong 边 · 根 `../`

`def.banach-space` Banach 空间 + `thm.baire` Baire 纲定理 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `thm.geometric-series` 几何级数 + `def.dependent-choice` 依赖选择原理 + `def.closure` 拓扑闭包 + `def.norm` 范数 → `thm.open-mapping-banach` 开映射定理（Banach 版）

**满射性和开映射性。** 对任意 $y\in F$，取正整数 $m$ 使 $y/m\in cB_F$。若 $u(x)=y/m$，则 $u(mx)=y$。对任意开集 $U\subseteq E$ 和 $x\in U$，取 $\rho>0$ 使 $x+\rho B_E\subseteq U$。于是 $u(x)+\rho c B_F\subseteq u(U)$，故 $u(U)$ 开。反之，若 $u$ 是开映射，开单位球的像是零的开邻域，缩小半径即得包含于其中的正半径闭球。

> 闭单位球的像未必闭。逼近过程中控制每个修正项的范数，使其和仍属于闭单位球。
