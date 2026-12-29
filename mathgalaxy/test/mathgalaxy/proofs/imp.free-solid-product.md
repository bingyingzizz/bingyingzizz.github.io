# $C(S,\mathbb{Z})$ 自由 $\implies$ $Z[S]^{\blacksquare} \cong \prod_I\mathbb{Z}$
`imp.free-solid-product` · 推出 · strong 边 · 根 `../`

`thm.csz-free` 整值连续函数群的自由性 + `def.free-solid-group` 自由固态阿贝尔群 + `def.internal-hom` 内 Hom + `def.limit` 极限/余极限 → `cor.free-solid-product` 自由固态阿贝尔群的乘积分解

在与定义相同的固定测试界 $\kappa$ 内，取基数小于 $\kappa$ 的 $S$ 的全部有限开闭分划 $S_i$。每个连续整值函数在某个分划的各块上为常数，故
$$C(S,\mathbb Z)=\varinjlim_i C(S_i,\mathbb Z).$$
将这些函数群视为离散凝聚态群。有限自由群的对偶在分划细化时沿各纤维求和，恰好给出 $\mathbb Z[S_i]$ 的过渡映射。因此在凝聚态群中取内 Hom 得到
$$\mathbb Z[S]^{\blacksquare}\cong\underline{\operatorname{Hom}}(C(S,\mathbb Z),\mathbb Z)
\cong\underline{\operatorname{Hom}}\left(\bigoplus_I\mathbb Z,\mathbb Z\right)
\cong\prod_I\mathbb Z.$$
中间一步用 `thm.csz-free`。在单点上取值得到 $M(S,\mathbb Z)$。当 $S$ 无限

> 续见 proofs/imp.free-solid-product.2.md
