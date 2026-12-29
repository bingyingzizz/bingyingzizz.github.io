# 把平衡关系写成右模同态的线性条件
`imp.balanced-hom-tensor-adjunction` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.adjoint` 伴随函子 + `def.bimodule` 双模 → `thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随

**核对两种右作用。** 双模公理保证 $(mr)\otimes(ns)=m\otimes((rn)s)$，故右乘 $s$ 保持平衡关系。又 $h(r(ns))=h((rn)s)=h(rn)s$，故 $hr$ 仍是右 $S$-模同态。相继右乘时 $((hr)r')(n)=h(r(r'n))=h((rr')n)$。其余模公理对纯张量和函数值逐项验证即可。

> 续见 proofs/imp.balanced-hom-tensor-adjunction.2.md
