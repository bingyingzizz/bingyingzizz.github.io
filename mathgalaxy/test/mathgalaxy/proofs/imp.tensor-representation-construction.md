# 按双线性泛性质延拓并在纯张量上检验复合
`imp.tensor-representation-construction` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `def.g-module` 群模 + `def.representation-morphism` 表示同态 + `def.tensor-representation` 张量积表示 + `def.functor` 函子 → `prop.tensor-representation-construction` 张量积表示的良定义与函子性

固定 $g$。映射 $(v,w)\mapsto\rho(g)v\otimes\sigma(g)w$ 对两个变量分别线性；由张量积的万有性质唯一延拓为线性映射 $\tau(g)$。在纯张量上有 $\tau(1)(v\otimes w)=v\otimes w$，且
$$\tau(g)\tau(h)(v\otimes w)=\rho(gh)v\otimes\sigma(gh)w=\tau(gh)(v\otimes w).$$
纯张量张成张量积（亦可直接用泛性质的唯一性），故 $\tau(1)=\operatorname{id}$ 且 $\tau(g)\tau(h)=\tau(gh)$。特别地，$\tau(g^{-1})$ 是 $\tau(g)$ 的双侧逆，故得到左群模结构。

> 续见 proofs/imp.tensor-representation-construction.2.md
