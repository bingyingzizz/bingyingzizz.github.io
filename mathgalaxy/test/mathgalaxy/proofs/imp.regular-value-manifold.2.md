# 用淹没的局部标准形构造切片卡
`imp.regular-value-manifold` · 推出 · strong 边 · 根 `../`

`def.regular-value-manifold` 流形映射的正则值 + `prop.immersion-local-form` 浸入与淹没的局部标准形 + `prop.embedded-submanifold-structure` 嵌入子流形的光滑结构 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.rank-nullity` 秩-零化度定理 → `thm.regular-value-manifold` 流形间映射的正则值定理

**闭性。** $M$ 是 Hausdorff 空间，单点集 $\{c\}$ 是闭集。$F$ 连续，所以 $S=F^{-1}(c)$ 是闭集。

**切空间。** 记包含映射为 $i:S\hookrightarrow N$。由 `prop.embedded-submanifold-structure`，$i$ 是浸入，所以 $\mathrm di_p$ 是单射，它的像的维数为 $n-m$。复合 $F\circ i$ 是常值映射，由 `prop.differential-chain-rule` 得 $\mathrm dF_p\circ\mathrm di_p=0$。因此 $\mathrm di_p(T_pS)\subseteq\ker\mathrm dF_p$。由 `thm.rank-nullity`，$\dim\ker\mathrm dF_p=n-m$，两者维数相同，故相等。

> 续见 proofs/imp.regular-value-manifold.3.md
