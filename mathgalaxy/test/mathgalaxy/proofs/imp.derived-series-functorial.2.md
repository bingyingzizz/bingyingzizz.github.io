# 比较生成元，再逐项应用换位子群的同态取像公式
`imp.derived-series-functorial` · 推出 · strong 边 · 根 `../`

`def.derived-series` 导出列 + `def.commutator-subgroup` 换位子群 + `def.group-hom` 群同态 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.induction` 归纳原理与递推定义 + `def.inner-automorphism` 内自同构 → `prop.derived-series-functorial` 导出列与群同态

右端每个生成元都可用 $K$ 中的原像写出，所以这里是等式。对 $k=0$ 等式 $f(G)=f(G)$ 显然；若 $f(G^{(k)})=f(G)^{(k)}$，再应用上式即得到 $k+1$ 的等式。由像群 $f(G)$ 是 $H$ 的子群，第一段进一步给出包含关系；当 $f$ 满射时 $f(G)=H$，故等号成立。

若 $f$ 是 $G$ 的自同构，则 $f(G)=G$，故 $f(G^{(k)})=G^{(k)}$。特别地，所有内共轭自同构都保持 $G^{(k)}$，这正说明 $G^{(k)}\trianglelefteq G$。
