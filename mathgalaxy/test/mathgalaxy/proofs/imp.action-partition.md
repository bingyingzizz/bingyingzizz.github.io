# 用单位元、逆元和乘积验证等价关系
`imp.action-partition` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `prop.quotient-partition` 等价类与划分 + `def.orbit` 轨道 → `prop.action-partition` 轨道构成划分

由群作用公理，$e\cdot x=x$ 得自反性。若 $y=g\cdot x$，则 $x=g^{-1}\cdot y$，得对称性。若再有 $z=h\cdot y$，则 $z=(hg)\cdot x$，得关系的传递性。按轨道的定义，$x$ 的等价类就是 $Gx$，故由等价类的划分性质得到结论。

> 对群 $G$ 在 $X$ 上的作用，关系 $x\sim y\iff y\in Gx$ 是等价关系。它的等价类是轨道，故不同轨道构成 $X$ 的划分。
