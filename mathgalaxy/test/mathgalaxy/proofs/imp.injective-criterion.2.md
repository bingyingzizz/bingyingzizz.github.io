# 推出给出延拓，分裂引理给出其余
`imp.injective-criterion` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.projective-object` 投射 / 内射对象 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.additive-functor` 加法函子 + `prop.exact-functor-short-exact` 正合函子的短正合列判据 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-criterion` 内射对象的判据

**(1) $\iff$ (3)。** 复合对每个变量都保持加法，故 $\operatorname{Hom}(-, I) : \mathcal A^{\mathrm{op}} \to \mathbf{Ab}$ 是加法函子。$\mathcal A^{\mathrm{op}}$ 中的短正合列恰由 $\mathcal A$ 中的短正合列 $0 \to A \to B \to C \to 0$ 反向得到。由 `prop.exact-functor-short-exact`，(3) 等价于每条这样的列都给出短正合列
$$0 \to \operatorname{Hom}(C, I) \to \operatorname{Hom}(B, I) \to \operatorname{Hom}(A, I) \to 0.$$
从 $B$ 出发并消去 $A \to B$ 的映射按余核性质唯一经 $C$ 分解，所以这条列在前两个非

> 续见 proofs/imp.injective-criterion.3.md
