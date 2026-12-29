# 基本群胚的函子性　`prop.fundamental-groupoid-functor`　·　续页（第 2 页）
[在星图里打开](../#n=prop.fundamental-groupoid-functor)　·　第 1 页 [nodes/prop.fundamental-groupoid-functor.md](./prop.fundamental-groupoid-functor.md)

## 陈述（续）
设 $X,Y,Z$ 是拓扑空间。
1. `def.fundamental-groupoid` 中的复合良定义，$\Pi_1(X)$ 是群胚。
2. 连续映射 $f:X\to Y$ 给出函子 $\Pi_1(f):\Pi_1(X)\to\Pi_1(Y)$，它把点 $x$ 送到 $f(x)$，把 $[\alpha]$ 送到 $[f\circ\alpha]$。此外，$\Pi_1(\mathrm{id}_X)$ 是恒等函子，且对连续映射 $g:Y\to Z$ 有 $\Pi_1(g\circ f)=\Pi_1(g)\circ\Pi_1(f)$。
3. 对 $x_0\in X$，$\Pi_1(X)$ 中从 $x_0$ 到自身的态射组成的集合就是 $\pi_1(X,x_0)$，而复合 $[\beta]\circ[\alpha]$ 等于基本群中的乘积 $[\alpha][\beta]$。取逆 $[\alpha]\mapsto[\alpha]^{-1}$ 因而是从 $\pi_1(X,x_0)$ 到自同构群 $\operatorname{Aut}_{\Pi_1(X)}(x_0)$ 的群同构。

> 续见 [nodes/prop.fundamental-groupoid-functor.3.md](./prop.fundamental-groupoid-functor.3.md)
