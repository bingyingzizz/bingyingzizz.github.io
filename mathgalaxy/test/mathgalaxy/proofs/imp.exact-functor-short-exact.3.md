# 把次箭头分解为满态射与单态射
`imp.exact-functor-short-exact` · 推出 · strong 边 · 根 `../`

`prop.left-exact-criterion` 左正合性的判据 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `prop.equalizer-mono` 等化子是单态射，余等化子是满态射 + `def.exact-functor` 正合函子 → `prop.exact-functor-short-exact` 正合函子的短正合列判据

令 $c:C\to Q$ 为 $m$ 的余核。单态射 $m$ 是 $c$ 的核，所以 $0\to I\xrightarrow{m}C\xrightarrow{c}Q\to0$ 也是短正合列。由假设，$F(m)$ 是 $F(c)$ 的核。核箭头都是单态射，故 $F(m)$ 左可消。又 $F(g)=F(m)F(e)$，于是 $F(g)s=0$ 当且仅当 $F(e)s=0$，从而 $F(i)$ 是 $F(g)$ 的核。

**右正合。** 反范畴仍是阿贝尔范畴，短正合列反向后仍是短正合列，左正合列与右正合列互换。$F^{\mathrm{op}}$ 也是加法函子，对它应用第一条即得第二条。

> 续见 proofs/imp.exact-functor-short-exact.4.md
