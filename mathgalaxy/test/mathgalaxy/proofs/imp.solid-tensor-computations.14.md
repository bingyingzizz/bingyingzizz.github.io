# 由整数群乘积公式和求值短正合列计算
`imp.solid-tensor-computations` · 推出 · strong 边 · 根 `../`

`def.p-adic-absolute-value` p 进绝对值 + `def.mapping-cone` 映射锥 + `thm.solid-derived` 固态复形与导出范畴 + `prop.exact-to-triangle` 正合列给出导出三角 + `def.formal-power-series` 形式幂级数 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `thm.solid-abelian` 固态群构成阿贝尔子范畴 + `prop.solid-product-tensor` 整数群乘积的固态张量积 + `cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `prop.solid-padic-evaluation` 在素数处求值的幂级数短正合列 + `cor.p-adic-units` p 进整数的单位 + `thm.solid-tensor` 固态张量积 → `ex.solid-tensor-computations` 固态张量积的计算

- $a = \ell \ne p$：由 $|\ell|_p=1$ 和单位判据，$\ell \in \mathbb{Z}_p^{\times}$，故 $T - \ell = -\ell(1 - \ell^{-1}T)$ 在 $\mathbb{Z}_p[[T]]$ 中可逆。逆元是 $-\sum_{n\ge0}\ell^{-n-1}T^n$，逐项相乘即可

> 续见 proofs/imp.solid-tensor-computations.15.md
