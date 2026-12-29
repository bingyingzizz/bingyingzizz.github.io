# 把锥沿伴随双射转置
`imp.right-adjoint-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-naturality` 伴随双射的自然性 + `prop.limit-cone-unique` 极限锥之间的唯一同构 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.limit` 极限/余极限 → `thm.right-adjoint-preserves-limits` 伴随保极限与余极限

所以每个以 $X$ 为顶点的 $G\circ D$ 的锥都唯一地经过 $G(L)$，即 $(G(L), G(p_{i}))$ 是 $G\circ D$ 的极限，$G(\varprojlim D) \cong \varprojlim(G\circ D)$（极限在同构意义下唯一）。

**左伴随。** 由 `prop.adjunction-opposite`，$F^{\mathrm{op}}:\mathcal C^{\mathrm{op}}\to\mathcal D^{\mathrm{op}}$ 是 $G^{\mathrm{op}}$ 的右伴随，因而保持 $\mathcal C^{\mathrm{op}}$ 中已有的极限。反范畴中的极限锥就是原范畴中的余极限余锥，所以 $F$ 保持 $\mathcal C$ 中已有的余极限。∎

> 整个证明只用了两样东西：**伴随的同构**与**极限的泛性质**。这就是为什么这条定理几乎不需要任何额外假设。
