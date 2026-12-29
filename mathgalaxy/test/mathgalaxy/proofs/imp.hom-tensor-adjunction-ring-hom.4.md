# 用平衡双加性映射的万有性质构造互逆映射
`imp.hom-tensor-adjunction-ring-hom` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.scalar-restriction` 标量限制 + `def.module-hom` 模同态 + `def.module` 模 + `def.adjoint` 伴随函子 → `thm.hom-tensor-adjunction-ring-hom` 沿环同态的 Hom–张量伴随

**互逆。** 对任意 $m,n$：$\Phi(\Psi(\psi))(m)(n)=\Psi(\psi)(m\otimes n)=\psi(m)(n)$，故 $\Phi\Psi=\mathrm{id}$。$\Psi(\Phi(\theta))$ 与 $\theta$ 在纯张量 $m\otimes n$ 上都取 $\theta(m\otimes n)$，纯张量生成 $M\otimes_RN$，两者都是加法的，故 $\Psi\Phi=\mathrm{id}$。

> 续见 proofs/imp.hom-tensor-adjunction-ring-hom.5.md
