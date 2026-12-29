# 外微分的良定性与运算律　`prop.exterior-derivative-manifold`　·　续页（第 2 页）
[在星图里打开](../#n=prop.exterior-derivative-manifold)　·　第 1 页 [nodes/prop.exterior-derivative-manifold.md](./prop.exterior-derivative-manifold.md)

## 陈述（续）
`def.exterior-derivative-manifold` 的局部公式在重叠处相容，因而定义了全局外微分。

设 $M$ 是光滑流形（允许带边）。存在**唯一**的一族算子 $\mathrm{d} : \Omega^{k}(M)\to\Omega^{k+1}(M)$（$k\ge 0$）使

1. 在函数上 $\mathrm{d}f$ 就是 $f$ 的微分：$\mathrm{d}f_{p}(v) = v(f)$ 对 $v\in T_{p}M$；
2. $\mathrm{d}$ 是 $\mathbb{R}$-线性的；
3. **反导子**：$\omega$ 是 $k$-形式时 $\mathrm{d}(\omega\wedge\tau) = \mathrm{d}\omega\wedge\tau + (-1)^{k}\omega\wedge\mathrm{d}\tau$；
4. $\mathrm{d}^{2} = 0$。

这族算子正是上述外微分。

> 续见 [nodes/prop.exterior-derivative-manifold.3.md](./prop.exterior-derivative-manifold.3.md)
