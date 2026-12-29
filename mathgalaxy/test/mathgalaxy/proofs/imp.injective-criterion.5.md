# 推出给出延拓，分裂引理给出其余
`imp.injective-criterion` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.projective-object` 投射 / 内射对象 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.additive-functor` 加法函子 + `prop.exact-functor-short-exact` 正合函子的短正合列判据 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-criterion` 内射对象的判据

**(2) $\implies$ (1)。** 给定 $\iota : A \rightarrowtail B$、$f : A \to I$，按 `def.kernel-cokernel` 取余核 $P = \operatorname{coker}\bigl((\iota, -f) : A \to B \oplus I\bigr)$，它就是 $\iota$ 与 $f$ 的推出。则 $I \to P$ 单：若 $t : T \to I$ 在 $P$ 中为零，则 $(0, t)$ 穿过 $(\iota, -f)$（后者单，故是自己余核的核），写成 $(0, t) = (\iota s, -f s)$；$\iota s = 0$ 给出 $s = 0$，$t = 0$。取收缩 $r : P \to I$，令 $g = r \circ (B \to P)$。因 $(\iota,-f)$ 在 $P$ 中为零，$A\xrightarrow{\iota}B\to P$

> 续见 proofs/imp.injective-criterion.6.md
