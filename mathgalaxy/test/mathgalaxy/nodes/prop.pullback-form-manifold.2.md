# 拉回的光滑性与运算律　`prop.pullback-form-manifold`　·　续页（第 2 页）
[在星图里打开](../#n=prop.pullback-form-manifold)　·　第 1 页 [nodes/prop.pullback-form-manifold.md](./prop.pullback-form-manifold.md)

## 陈述（续）
设 $F:M\to N$ 是光滑映射，流形允许带边。由 `def.pullback-form-manifold` 给出的拉回将光滑形式送到光滑形式，并满足下列运算律。

1. $F^{\ast}$ 是 $\mathbb{R}$-线性的；对函数 $F^{\ast}f = f\circ F$；
2. **保楔积**：$F^{\ast}(\omega\wedge\eta) = F^{\ast}\omega\wedge F^{\ast}\eta$；
3. **与 $\mathrm{d}$ 交换**：$\mathrm{d}(F^{\ast}\omega) = F^{\ast}(\mathrm{d}\omega)$；
4. **保复合**：$(G\circ F)^{\ast} = F^{\ast}\circ G^{\ast}$，$(\operatorname{id})^{\ast} = \operatorname{id}$。

于是 $F^{\ast} : \Omega^{\bullet}(N)\to\Omega^{\bullet}(M)$ 是**微分分次代数**的同态。

> 续见 [nodes/prop.pullback-form-manifold.3.md](./prop.pullback-form-manifold.3.md)
