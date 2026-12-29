# 用平衡双加性映射的万有性质构造互逆映射
`imp.hom-tensor-adjunction-ring-hom` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.scalar-restriction` 标量限制 + `def.module-hom` 模同态 + `def.module` 模 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-ring-hom` 沿环同态的 Hom–张量伴随

**自然性。** 对 $R$-模同态 $\alpha:M_1\to M_2$：$\Phi(\theta\circ(\alpha\otimes1))(m)(n)=\theta(\alpha(m)\otimes n)=(\Phi(\theta)\circ\alpha)(m)(n)$。对 $S$-模同态 $\beta:P_1\to P_2$：$\Phi(\beta\circ\theta)(m)(n)=\beta(\theta(m\otimes n))=\bigl(\beta\circ\Phi(\theta)(m)\bigr)(n)$。这是 $(-)\otimes_RN\dashv\operatorname{Res}\operatorname{Hom}_S(N,-)$ 的自然双射，即 Hom 是右伴随、张量是左伴随。∎
