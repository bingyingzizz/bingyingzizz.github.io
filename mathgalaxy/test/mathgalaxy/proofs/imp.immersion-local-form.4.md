# 最大秩在邻域内保持，再用常秩定理
`imp.immersion-local-form` · 推出 · strong 边 · 根 `../`

`def.manifold-immersion` 流形间的浸入与淹没 + `cor.rank-theorem` 常秩定理 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.immersion-local-form` 浸入与淹没的局部标准形

**第 4 条。** 若 $\mathrm dF_p$ 是线性同构，则 $m=n=r$，标准形是恒等映射，所以 $F$ 把 $p$ 的一个开邻域微分同胚地映到开集。反过来，设 $F|_U:U\to F(U)$ 是到开集的微分同胚，逆为 $G$。对 $G\circ F|_U=\mathrm{id}$ 与 $F|_U\circ G=\mathrm{id}$ 用 `prop.differential-chain-rule`，$\mathrm dG_{F(p)}$ 是 $\mathrm dF_p$ 的逆。对所有 $p$ 应用这一等价，就得到最后的结论。∎
