# 不变量函子的表示　`prop.invariants-evaluation`　·　续页（第 2 页）
[在星图里打开](../#n=prop.invariants-evaluation)　·　第 1 页 [nodes/prop.invariants-evaluation.md](./prop.invariants-evaluation.md)

## 陈述（续）
设 $R$ 是交换含幺环，$G$ 是群，$M$ 是左 $R[G]$-模，$R$ 带平凡左作用。在 $1$ 处求值得到自然同构
$$\operatorname{Hom}_{R[G]}(R,M)\cong M^G.$$
不变量函子左正合，通常不右正合。对 $n\ge0$ 有自然同构 $H^n(G,M)\cong\operatorname{Ext}_{R[G]}^n(R,M)$，特别地 $H^0(G,M)\cong M^G$。

更一般地，记 $\mathrm{triv}:R\text{-}\mathbf{Mod}\to R[G]\text{-}\mathbf{Mod}$ 为赋予平凡群作用的函子。对任意 $R$-模 $T$ 有自然双射
$$\operatorname{Hom}_{R[G]}(\mathrm{triv}(T),M)\cong\operatorname{Hom}_R(T,M^G).$$
因此不变量函子是平凡作用函子的右伴随。

> 续见 [nodes/prop.invariants-evaluation.3.md](./prop.invariants-evaluation.3.md)
