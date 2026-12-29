# 用平衡双加性映射的万有性质构造互逆映射
`imp.hom-tensor-adjunction-ring-hom` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.scalar-restriction` 标量限制 + `def.module-hom` 模同态 + `def.module` 模 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-ring-hom` 沿环同态的 Hom–张量伴随

**S-结构良定。** 固定 $s\in S$：$(m,n)\mapsto m\otimes sn$ 是双加性的，且 $R$-平衡（$mr\otimes sn=m\otimes\varphi(r)sn=m\otimes s(\varphi(r)n)$，其中用 $S$ 交换），由 `prop.balanced-tensor-universal` 诱导出加法群自同态，记为 $s\cdot$；模公理在纯张量上直接验证。

> 续见 proofs/imp.hom-tensor-adjunction-ring-hom.2.md
