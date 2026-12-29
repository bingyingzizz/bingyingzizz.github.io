# 最大秩在邻域内保持，再用常秩定理
`imp.immersion-local-form` · 推出 · strong 边 · 根 `../`

`def.manifold-immersion` 流形间的浸入与淹没 + `cor.rank-theorem` 常秩定理 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.immersion-local-form` 浸入与淹没的局部标准形

**第 2 条的其余部分。** 设 $p$ 在标准形坐标中为 $(b,b')$，其中 $b\in\mathbb R^m$，$b'\in\mathbb R^{n-m}$。源图卡的像是开方体 $Q\times Q'$，$b\in Q$，$b'\in Q'$。令 $W$ 为目标坐标落在 $Q$ 中的点集，它是 $F(p)$ 的开邻域。坐标中的映射 $y\mapsto(y,b')$ 给出光滑映射 $\sigma:W\to N$，它满足 $F\circ\sigma=\mathrm{id}_W$ 与 $\sigma(F(p))=p$。

**第 3 条。** 设 $F$ 是淹没，$O\subseteq N$ 是开集，$p\in O$。取上述 $\sigma$，则 $\sigma^{-1}(O)$ 是 $F(p)$ 的开邻域。对其中的 $y$ 有 $y=F(\sigma(y))\in F(O)$。因此 $F(O)$ 是开集。

> 续见 proofs/imp.immersion-local-form.4.md
