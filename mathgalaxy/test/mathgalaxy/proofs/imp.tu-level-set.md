# 隐函数定理 $\implies$ 正则水平集是流形
`imp.tu-level-set` · 推出 · strong 边 · 根 `../`

`thm.implicit-function` 隐函数定理 + `def.smooth-manifold` 光滑流形 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.chain-rule-multi` 多元链式法则 + `thm.rank-nullity` 秩-零化度定理 → `thm.regular-level-set` 正则水平集定理

**逐点造卡。** 取 $p\in M = F^{-1}(c)$。

$\mathrm{d}F_{p}$ 满射给出秩 $m$，故有 $m$ 个坐标（重排后记 $y = (x^{n-m+1},\ldots,x^{n})$）使 $m\times m$ 矩阵 $\partial F/\partial y(p)$ 可逆。

写 $p=(x_0,y_0)$。由隐函数定理，存在 $p$ 的开邻域 $D$，使

$$M\cap D = \{(x,g(x)) : x\in W\},\qquad g\in C^{\infty}(W),$$

其中 $W\subseteq\mathbb{R}^{n-m}$ 是含 $x_{0}$ 的开集、$g(x_{0}) = y_{0}$。于是 $\varphi\bigl(x,g(x)\bigr) := x$ 把 $M$ 的这一块同胚地送到 $W$，这就是一张 $n-m$ 维图卡。

> 续见 proofs/imp.tu-level-set.2.md
