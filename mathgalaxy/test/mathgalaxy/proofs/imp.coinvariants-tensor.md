# 用商模和张量积的泛性质识别余不变量
`imp.coinvariants-tensor` · 推出 · strong 边 · 根 `../`

`def.coinvariant-functor` 余不变量 + `def.quotient-module` 商模 + `prop.quotient-module-universal` 商模的泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-right-exact` 张量函子右正合 + `def.adjoint` 伴随函子 → `prop.coinvariants-tensor` 余不变量的张量表达

对平凡作用的 $T$，模同态 $f:M\to T$ 满足 $f(gm-m)=gf(m)-f(m)=0$，故由商模泛性质唯一经 $M_G$ 分解。反之，任意 $R$-线性 $M_G\to T$ 与商映射的复合是 $R[G]$-线性的，因为两个模上的群作用均平凡。此双射对两模自然，给出左伴随。

> 续见 proofs/imp.coinvariants-tensor.2.md
