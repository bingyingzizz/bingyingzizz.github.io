# 用有限闭开分割延拓点上的群同态
`imp.discrete-functor-coproduct` · 推出 · strong 边 · 根 `../`

`prop.condensed-criterion` 凝聚态集的刻画 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.product` 积 / 余积 → `prop.discrete-functor-coproduct` 离散函子保直和

对凝聚态阿贝尔群 $A$，任一态射 $M^{\mathrm{disc}}\to A$ 在单点处给出群同态 $u:M\to A(*)$。反过来，界内紧 Hausdorff 测试空间上的局部常值映射 $f:S\to M$ 像有限。在每个非空纤维 $f^{-1}(m)$ 上从单点拉回 $u(m)$，由 `prop.condensed-criterion` 的有限余积判据，沿这族闭开分割唯一粘合成 $A(S)$ 的截面。拉回分割可见构造自然，取两个分割的共同加细可见它保加法。粘合唯一性表明这与单点取值互逆。于是从 $(\bigoplus_i M_i)^{\mathrm{disc}}$ 到 $A$ 的态射等价于一族 $M_i\to A(*)$，即一族 $M_i^{\mathrm{disc}}\to A$。这就是直和的万有性质。
