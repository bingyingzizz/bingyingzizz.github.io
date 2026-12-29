# 分别提升同构及其逆
`imp.fully-faithful-injective` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.fully-faithful-injective` 全忠实函子本质单射

给定同构 $u:F(X)\to F(Y)$。由满性取 $f:X\to Y$ 和 $g:Y\to X$ 分别提升 $u,u^{-1}$。则 $F(gf)=1_{F(X)}=F(1_X)$，由忠实性得 $gf=1_X$。同理 $fg=1_Y$，故 $f$ 是同构。
