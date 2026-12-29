# 用平衡双加性映射的万有性质构造互逆映射
`imp.hom-tensor-adjunction-ring-hom` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.scalar-restriction` 标量限制 + `def.module-hom` 模同态 + `def.module` 模 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-ring-hom` 沿环同态的 Hom–张量伴随

**$\Phi$ 良定且是 $S$-模同态。** 对 $\theta\in\operatorname{Hom}_S(M\otimes_RN,P)$ 与 $m\in M$：$\Phi(\theta)(m)=\theta(m\otimes-)$ 是 $S$-线性的，因 $\theta(m\otimes sn)=\theta(s(m\otimes n))=s\theta(m\otimes n)$。$\Phi(\theta)$ 对 $m$ 是 $R$-线性的：$\theta((rm)\otimes n)=\theta(r\cdot(m\otimes n))=\varphi(r)\theta(m\otimes n)$，而 $R$ 在 $\operatorname{Hom}_S(N,P)$ 上经 $\varphi$ 作用。$\Phi$ 保加法，且 $\Phi(s\theta)(m)(n)=s\theta(m\otimes n)=(s\cdot\Phi(\theta)(m))(n)$，所以 $\Phi$ 是 $S$-线性的。

> 续见 proofs/imp.hom-tensor-adjunction-ring-hom.3.md
