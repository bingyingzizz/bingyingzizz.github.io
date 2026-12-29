# 把平衡关系写成右模同态的线性条件
`imp.balanced-hom-tensor-adjunction` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.adjoint` 伴随函子 + `def.bimodule` 双模 → `thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随

**构造互逆映射。** 给定 $f$，写 $g(m)(n)=f(m\otimes n)$。右 $S$-线性给出 $g(m)(ns)=g(m)(n)s$，平衡关系给出 $g(mr)(n)=g(m)(rn)$，故 $g(mr)=g(m)r$。反向给定右 $R$-线性的 $g$，则 $(m,n)\mapsto g(m)(n)$ 双加且平衡，由 `prop.balanced-tensor-universal` 唯一诱导群同态 $f$。由 $g(m)$ 的右 $S$-线性，$f$ 在每个纯张量上保持右 $S$-作用，因而处处保持。两个对应逐点互逆且保持加法。

> 续见 proofs/imp.balanced-hom-tensor-adjunction.3.md
