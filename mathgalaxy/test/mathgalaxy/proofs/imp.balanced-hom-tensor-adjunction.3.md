# 把平衡关系写成右模同态的线性条件
`imp.balanced-hom-tensor-adjunction` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.adjoint` 伴随函子 + `def.bimodule` 双模 → `thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随

对右模映射 $a:M'\to M$、$b:P\to P'$ 以及双模映射 $c:N'\to N$，由 `prop.tensor-bifunctor`，$b f(a\otimes c)$ 对应于 $m'\mapsto b\circ g(a(m'))\circ c$。直接在 $n'\in N'$ 处求值即同得 $b(f(a(m')\otimes c(n')))$。故同构自然，取 $c=1_N$ 即给出 `def.adjoint` 中的伴随。
