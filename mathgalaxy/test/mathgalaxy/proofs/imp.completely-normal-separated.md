# 删去两个闭包的公共部分
`imp.completely-normal-separated` · 推出 · strong 边 · 根 `../`

`def.completely-normal-space` 完全正规空间 + `def.normal-space` 正规空间 + `def.subspace-topology` 子空间拓扑 → `prop.completely-normal-separated` 完全正规空间的分离集判据

**由完全正规得到分离。** 取全空间为子空间，即知单点闭。设 $A,B$ 是一对分离集，令 $Y=X\setminus(\overline A\cap\overline B)$，这是开子空间。因 $A\cap\overline B=\emptyset$ 且 $\overline A\cap B=\emptyset$，$A,B$ 都包含于 $Y$。集合 $\overline A\cap Y$ 与 $\overline B\cap Y$ 是 $Y$ 中的不交闭集，分别包含 $A,B$。由 $Y$ 正规，它们有不交的开邻域。$Y$ 在 $X$ 中开，故这些开邻域在 $X$ 中也开。

> 续见 proofs/imp.completely-normal-separated.2.md
