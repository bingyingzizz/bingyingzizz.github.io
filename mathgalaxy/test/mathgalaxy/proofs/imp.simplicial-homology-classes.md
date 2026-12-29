# 在闭链群内对边界取商
`imp.simplicial-homology-classes` · 推出 · strong 边 · 根 `../`

`def.simplicial-homology` 单纯同调群 + `prop.simplicial-boundary-square` 单纯边缘的平方为零 + `def.chain-group` 链群 + `def.quotient-group` 商群 → `prop.simplicial-homology-classes` 单纯同调类相等的判据

由 `prop.simplicial-boundary-square`，$\partial_p\partial_{p+1}=0$，故 $B_p=\operatorname{im}\partial_{p+1}\subseteq\ker\partial_p=Z_p$。由 `def.chain-group`，链群是阿贝尔群，子群 $Z_p$ 亦交换，故 $B_p$ 在其中正规。按 `def.quotient-group`，两陪集相等恰好表示 $z-z^{\prime}\in B_p$，即二者之差是某个高一维链的边界。取 $z^{\prime}=0$ 得零类判据。
