# 推出给出延拓，分裂引理给出其余
`imp.injective-criterion` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.projective-object` 投射 / 内射对象 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.additive-functor` 加法函子 + `prop.exact-functor-short-exact` 正合函子的短正合列判据 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-criterion` 内射对象的判据

零项处总是正合的。余下的条件是限制映射 $\operatorname{Hom}(B, I) \to \operatorname{Hom}(A, I)$ 满。阿贝尔范畴中每个单态射 $\iota : A \to B$ 都是其余核的核，因而与余核组成短正合列。于是 (3) 等价于对每个单态射 $\iota$ 限制映射都满，这就是内射性。

> 续见 proofs/imp.injective-criterion.4.md
