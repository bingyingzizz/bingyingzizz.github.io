# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `thm.lie-hom-integration` Lie 代数同态的积分

**构造 $F$。** 连通流形道路连通且局部道路连通。由 `prop.covering-index`，$p$ 的层数等于 $\pi_1(G)$ 中某个子群的指数，而 $\pi_1(G)$ 平凡，故 $p$ 只有一层。双射的局部微分同胚是微分同胚，所以 $p$ 是 Lie 群同构。令 $F=q\circ p^{-1}$，则 $F$ 是光滑群同态，且 $\mathrm dF_e(v)=\mathrm dq_e(v,u(v))=u(v)$。

> 续见 proofs/imp.lieg-integration.4.md
