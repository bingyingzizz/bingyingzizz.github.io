# 由非零切向量场构造恒等映射到对径映射的同伦
`imp.hairy-ball` · 推出 · strong 边 · 根 `../`

`prop.antipodal-degree` 反射与对径映射的度 + `prop.degree-laws` 度的基本性质 + `thm.regular-level-set` 正则水平集定理 + `prop.bundle-section-frame` 整体标架判据 → `thm.hairy-ball` 毛球定理

$S^n$ 是 $x\mapsto\lVert x\rVert^2$ 在 $\mathbb R^{n+1}$ 上取值为 $1$ 的水平集，梯度 $2x$ 在其上处处非零。由 `thm.regular-level-set`，$T_xS^n=\{v\in\mathbb R^{n+1}:\langle x,v\rangle=0\}$。

**奇数维的构造。** 设 $n=2m-1$，把 $\mathbb R^{n+1}$ 看作 $\mathbb C^m$。令 $X(z)=iz$。$\langle z,iz\rangle$ 是 $i\lVert z\rVert^2$ 或其共轭的实部，等于零，所以 $X$ 是切向量场。它光滑，且 $\lVert X(z)\rVert=1$，处处非零。

> 续见 proofs/imp.hairy-ball.2.md
