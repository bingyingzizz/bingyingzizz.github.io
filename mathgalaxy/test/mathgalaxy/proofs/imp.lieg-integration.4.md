# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `thm.lie-hom-integration` Lie 代数同态的积分

**唯一性。** 设光滑群同态 $F_1:G\to H$ 也满足 $\mathrm d(F_1)_e=u$。图像 $\{(g,F_1(g)):g\in G\}$ 经 $g\mapsto(g,F_1(g))$ 取得 $G$ 的光滑结构，它是连通 Lie 子群，Lie 代数为 $\mathfrak p$。由 `thm.lie-subgroup-subalgebra` 的唯一性，它等于 $P$，即 $F$ 的图像。故 $F_1=F$。

> 续见 proofs/imp.lieg-integration.5.md
