# 用淹没的局部标准形构造切片卡
`imp.regular-value-manifold` · 推出 · strong 边 · 根 `../`

`def.regular-value-manifold` 流形映射的正则值 + `prop.immersion-local-form` 浸入与淹没的局部标准形 + `prop.embedded-submanifold-structure` 嵌入子流形的光滑结构 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.rank-nullity` 秩-零化度定理 → `thm.regular-value-manifold` 流形间映射的正则值定理

**切片卡。** 设 $p\in S$。$c$ 是正则值，所以 $\mathrm dF_p$ 是满射。由 `prop.immersion-local-form`，取 $p$ 附近的图卡 $(U,x)$ 与 $c$ 附近的图卡，使 $F$ 的局部表示为 $(x^1,\ldots,x^n)\mapsto(x^1,\ldots,x^m)$。在源与目标的前 $m$ 个坐标上作同一平移，可设 $c$ 的坐标为零。于是
$$S\cap U=\{q\in U:x^1(q)=\cdots=x^m(q)=0\}.$$
把坐标重排为 $(x^{m+1},\ldots,x^n,x^1,\ldots,x^m)$，就得到 $S$ 的切片卡。$p$ 任意，故 $S$ 是 $n-m$ 维嵌入子流形。

> 续见 proofs/imp.regular-value-manifold.2.md
