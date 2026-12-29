# 提升逆态射，再用忠实性消去函子
`imp.fully-faithful-reflects-iso` · 推出 · strong 边 · 根 `../`

`def.ff-faithful` 忠实 / 满 / 全忠实 + `def.isomorphism` 同构 → `prop.fully-faithful-reflects-iso` 全忠实函子反映同构

由于 $F$ 是满函子，存在 $g:Y\to X$ 使 $F(g)=F(f)^{-1}$。于是
$$F(gf)=F(g)F(f)=1_{F(X)}=F(1_X),\qquad F(fg)=1_{F(Y)}=F(1_Y).$$
忠实性给出 $gf=1_X$ 与 $fg=1_Y$，故 $g$ 是 $f$ 的逆。
