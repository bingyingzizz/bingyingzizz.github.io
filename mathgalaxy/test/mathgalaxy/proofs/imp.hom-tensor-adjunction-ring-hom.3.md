# 用平衡双加性映射的万有性质构造互逆映射
`imp.hom-tensor-adjunction-ring-hom` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.scalar-restriction` 标量限制 + `def.module-hom` 模同态 + `def.module` 模 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-ring-hom` 沿环同态的 Hom–张量伴随

**逆映射 $\Psi$。** 给定 $\psi\in\operatorname{Hom}_R(M,\operatorname{Res}\operatorname{Hom}_S(N,P))$，映射 $(m,n)\mapsto\psi(m)(n)$ 双加性，且平衡：$\psi(rm)(n)=\varphi(r)\psi(m)(n)=\psi(m)(\varphi(r)n)$（$\psi(m)$ 是 $S$-线性的）。由万有性质得唯一加法群同态 $\Psi(\psi):M\otimes_RN\to P$，$m\otimes n\mapsto\psi(m)(n)$；它是 $S$-线性的：$\Psi(\psi)(s(m\otimes n))=\psi(m)(sn)=s\psi(m)(n)$。

> 续见 proofs/imp.hom-tensor-adjunction-ring-hom.4.md
