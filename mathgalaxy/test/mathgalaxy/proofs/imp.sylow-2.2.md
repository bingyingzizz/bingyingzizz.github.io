# 按中心的阶分情况归纳
`imp.sylow-2` · 推出 · strong 边 · 根 `../`

`thm.class-equation` 类方程 + `prop.centralizer-subgroup` 中心化子是子群 + `prop.cauchy-group-order` Cauchy 素数阶元素定理 + `prop.cyclic-model` 循环子群与元素的阶 + `def.normal-subgroup` 正规子群 + `prop.quotient-group-construction` 商群乘法与自然投影 + `thm.subgroup-correspondence` 子群对应定理 + `thm.lagrange` Lagrange 定理 → `prop.sylow-existence` Sylow 子群的存在性

若 $p\mid |Z(G)|$，由 Cauchy 素数阶元素定理，在中心取阶为 $p$ 的元素 $z$。它生成的循环子群 $C=\langle z\rangle$ 阶为 $p$，且每个元素在共轭下不变，故 $C$ 正规。商群 $G/C$ 的阶为 $[G:C]=p^{a-1}m$，由归纳假设有阶为 $p^{i-1}$ 的子群 $H$。由子群对应定理，$H$ 在自然投影 

> 续见 proofs/imp.sylow-2.3.md
