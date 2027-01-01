# 先用线性 Hom 比较再核对等变性
`imp.hom-conjugation-tensor-dual` · 推出 · strong 边 · 根 `../`

`def.hom-conjugation-representation` Hom 共轭表示 + `prop.hom-conjugation-invariants` Hom 共轭表示的不变量 + `def.dual-representation` 对偶表示 + `def.tensor-representation` 张量积表示 + `prop.tensor-representation-construction` 张量积表示的良定义与函子性 + `prop.module-dual-tensor-hom` 对偶张量到 Hom 的自然映射 + `prop.projective-module-summand` 投射模的直和项判据 → `prop.hom-conjugation-tensor-dual` Hom 共轭表示的对偶张量实现

继承。

> 设 $G$ 是任意群，$F$ 是域，$V,W$ 是以 $F$ 为系数的左群模且 $\dim_F V<\infty$。对偶表示与张量积表示给出自然的 $G$-等变线性同构
$$V^*\otimes_F W\xrightarrow{\ \sim\ }\operatorname{Hom}_F(V,W),\qquad \ell\otimes w\longmapsto(v\mapsto\ell(v)w),$$
右边采用 Hom 共轭作用。
