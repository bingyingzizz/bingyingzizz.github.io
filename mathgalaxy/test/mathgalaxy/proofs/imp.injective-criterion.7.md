# 推出给出延拓，分裂引理给出其余
`imp.injective-criterion` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.projective-object` 投射 / 内射对象 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.additive-functor` 加法函子 + `prop.exact-functor-short-exact` 正合函子的短正合列判据 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-criterion` 内射对象的判据

**(2) $\iff$ (4)。** 短正合列 $0 \to I \to M \to M'' \to 0$ 分裂当且仅当 $I \to M$ 有收缩。这是 `prop.split-exact-biproduct` 的收缩判据。每个单态射 $I \rightarrowtail M$ 都嵌在这样一条列里。

**最后一条。** 设 $M'$ 内射。由 (4) 列分裂，$M \cong M' \oplus M''$。$\operatorname{Hom}(-, M' \oplus M'') \cong \operatorname{Hom}(-, M') \times \operatorname{Hom}(-, M'')$，故直和内射当且仅当两个直和项都内射。因 $M'$ 已内射，$M$ 内射 $\iff$ $M''$ 内射。$\blacksquare$
