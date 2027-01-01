# 直接核对共轭作用与不动条件
`imp.hom-conjugation-invariants` · 推出 · strong 边 · 根 `../`

`def.hom-conjugation-representation` Hom 共轭表示 + `def.g-module` 群模 + `prop.linear-hom-operations` 线性映射的运算 + `def.invariant-functor` 不变量函子 + `def.representation-morphism` 表示同态 → `prop.hom-conjugation-invariants` Hom 共轭表示的不变量

对于 $F$-线性映射 $T$，$(g\cdot T)(v)=gT(g^{-1}v)$ 仍为 $F$-线性映射。作用对 $T$ 的逐点加法和数乘线性，由单位元作用恒等及
$$(g\cdot(h\cdot T))(v)=ghT(h^{-1}g^{-1}v)=((gh)\cdot T)(v)$$
知它给出左 $G$-模；$g^{-1}$ 的作用是其逆。
对所有 $g$ 有 $g\cdot T=T$，当且仅当对所有 $g,v$ 有 $gT(g^{-1}v)=T(v)$。以 $gv$ 代 $v$，得到 $T(gv)=gT(v)$；反之同理。此恰是群表

> 续见 proofs/imp.hom-conjugation-invariants.2.md
