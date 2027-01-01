# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `thm.lie-hom-integration` Lie 代数同态的积分

是 Lie 子代数。由 `thm.lie-subgroup-subalgebra`，存在连通 Lie 子群 $P\subseteq G\times H$ 以 $\mathfrak p$ 为 Lie 代数。令 $p:P\to G$、$q:P\to H$ 为两个投影的限制，它们是光滑群同态。$\mathrm dp_e$ 把 $(v,u(v))$ 送到 $v$，是线性同构。

由 `prop.lie-local-diffeomorphism-covering`，该同态是满射覆叠映射。

> 续见 proofs/imp.lieg-integration.3.md
