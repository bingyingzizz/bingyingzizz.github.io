# 用双侧逆证明任意单侧逆都与它相等
`imp.iso-unique-section` · 推出 · strong 边 · 根 `../`

`def.section-retraction` 截面与收缩 + `def.isomorphism` 同构 → `prop.iso-unique-section` 同构的截面与收缩唯一

记 $g=f^{-1}$，由 $fg=1_Y$ 和 $gf=1_X$ 知 $g$ 既是截面又是收缩。任一截面 $s:Y\to X$ 满足 $s=(gf)s=g(fs)=g$；任一收缩 $r:Y\to X$ 满足 $r=r(fg)=(rf)g=g$。
