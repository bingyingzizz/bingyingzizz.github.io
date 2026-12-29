# 幺半性 + $C(S)\otimes C(T) = C(S\times T)$ $\implies$ 乘积公式
`imp.solid-product-tensor` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-flat` 自由阿贝尔层平坦 + `prop.free-sheaf-tensor` 自由对象的张量积 + `thm.solid-tensor` 固态张量积 + `cor.solid-compact-generators` 固态阿贝尔群的紧投射对象 + `cor.free-solid-product` 自由固态阿贝尔群的乘积分解 + `def.free-solid-group` 自由固态阿贝尔群 + `def.one-point-compactification` 一点紧化 + `thm.stone-profinite` Stone ⟺ 投射有限 → `prop.solid-product-tensor` 整数群乘积的固态张量积

最后，$C(S,\mathbb Z)\otimes C(T,\mathbb Z)\to C(S\times T,\mathbb Z)$ 将纯张量送到分离变量的乘积。有限开闭分割上这是两组示性函数到矩形示性函数的基对应。由紧性，每个连续整值函数都在某个有限开闭矩形覆盖的每块上恒定，分别加细两方向的分割即可。取滤过余极限得到同构。因此乘积空间的函数群有以 $I\times J$ 为指标的基，再用自由固态群的乘积表示即

> 续见 proofs/imp.solid-product-tensor.5.md
