# 最大秩在邻域内保持，再用常秩定理
`imp.immersion-local-form` · 推出 · strong 边 · 根 `../`

`def.manifold-immersion` 流形间的浸入与淹没 + `cor.rank-theorem` 常秩定理 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.immersion-local-form` 浸入与淹没的局部标准形

**标准形。** 由 `cor.rank-theorem` 的光滑情形，在 $a$ 与 $f(a)$ 附近作光滑坐标变换后，$f$ 变为 $(x^1,\ldots,x^n)\mapsto(x^1,\ldots,x^r,0,\ldots,0)$。把坐标变换与 $\varphi,\psi$ 复合，得到 $N$ 与 $M$ 的图卡。取 $r=n$ 得第 1 条的公式，取 $r=m$ 得第 2 条的公式。缩小源图卡，可设它的像是一个开方体，并且 $F$ 把它映入目标图卡。

**第 1 条的其余部分。** 标准包含 $x\mapsto(x,0)$ 是到像的同胚，且微分是单射。图卡是同胚，所以 $F$ 在该邻域上是到像的同胚，也是浸入，即光滑嵌入。

> 续见 proofs/imp.immersion-local-form.3.md
