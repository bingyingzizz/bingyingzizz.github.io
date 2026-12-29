# 证明每个阈值对应的开集都稠密
`imp.fa-ubp-resonance` · 推出 · strong 边 · 根 `../`

`thm.baire` Baire 纲定理 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 + `def.g-delta` Gδ 集与 Fσ 集 + `def.nowhere-dense` 无处稠密 + `def.meager-set` 第一纲 / 第二纲 + `def.residual-set` 剩余集 → `cor.ubp-resonance` 共振集是稠密 Gδ 集

所以各 $\Omega_k$ 都稠密。由 $E$ 完备和 Baire 纲定理，它们的交稠密。每个补集 $E\setminus\Omega_k$ 闭且内部为空，故无处稠密。它们的并 $E\setminus R$ 为第一纲集。 依 `def.residual-set`，$R$ 为 $E$ 中的剩余集。

> 无界不要求 $\|u_nx\|$ 趋于无穷。例如在实轴上取 $u_{2m}x=mx$、$u_{2m-1}x=0$，每个非零点都属于共振集，但奇数项恒为零。
