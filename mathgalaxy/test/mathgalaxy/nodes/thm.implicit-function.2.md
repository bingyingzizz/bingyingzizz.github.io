# 隐函数定理　`thm.implicit-function`　·　续页（第 2 页）
[在星图里打开](../#n=thm.implicit-function)　·　第 1 页 [nodes/thm.implicit-function.md](./thm.implicit-function.md)

## 陈述（续）
设 $U \subseteq \mathbb{R}^{n} \times \mathbb{R}^{m}$ 开，$F : U \to \mathbb{R}^{m}$ 是 $C^{1}$，$(a, b) \in U$ 满足 $F(a, b) = 0$，且 $D_y F(a, b)$ **可逆**。
（$D_y F$ 指只对后 $m$ 个变元求导的偏导数矩阵。）则存在 $a$ 的开邻域 $V \subseteq \mathbb{R}^{n}$、$b$ 的开邻域 $W \subseteq \mathbb{R}^{m}$ 满足 $V\times W\subseteq U$，以及**唯一**的 $C^{1}$ 映射 $g : V \to W$ 使

$$g(a) = b, \qquad F(x,y)=0\iff y=g(x)\qquad ((x,y)\in V\times W)$$

并且

$$Dg(x) = - \bigl( D_y F(x, g(x)) \bigr)^{-1} D_x F(x, g(x))$$

> 续见 [nodes/thm.implicit-function.3.md](./thm.implicit-function.3.md)
