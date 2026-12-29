# 由非零切向量场构造恒等映射到对径映射的同伦
`imp.hairy-ball` · 推出 · strong 边 · 根 `../`

`prop.antipodal-degree` 反射与对径映射的度 + `prop.degree-laws` 度的基本性质 + `thm.regular-level-set` 正则水平集定理 + `prop.bundle-section-frame` 整体标架判据 → `thm.hairy-ball` 毛球定理

**偶数维的障碍。** 设 $X$ 是 $S^n$ 上处处非零的连续切向量场，令 $u(x)=X(x)/\lVert X(x)\rVert$。$x$ 与 $u(x)$ 是正交的单位向量，所以
$$H(x,t)=\cos(\pi t)\,x+\sin(\pi t)\,u(x),\qquad 0\le t\le1$$
是单位向量。$H$ 是 $S^n$ 上从恒等映射到对径映射的同伦。由 `prop.degree-laws`，两者的度相等，恒等映射的度为 $1$。由 `prop.antipodal-degree`，$S^n\subset\mathbb R^{n+1}$ 上对径映射的度为 $(-1)^{n+1}$。因此 $(-1)^{n+1}=1$，$n$ 是奇数。

**切丛。** 设 $n$ 是正偶数。若 $TS^n$ 平凡，由 `prop.bundle-section-frame`，它有由 $n$ 个光滑截面组成的整体标架。其中任一截面都是处处非零的切向量场，与上面的结论矛盾。∎
