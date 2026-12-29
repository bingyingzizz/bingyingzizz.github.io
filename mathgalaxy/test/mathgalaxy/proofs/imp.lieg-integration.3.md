# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 → `thm.lie-hom-integration` Lie 代数同态的积分

**$p$ 是覆叠映射。** 由 $p\circ L_a=L_{p(a)}\circ p$ 和链式法则，$\mathrm dp$ 在每点都可逆，由 `thm.inverse-function`，$p$ 是局部微分同胚。它的像是 $G$ 的开子群，其余陪集也开，由 $G$ 连通知 $p$ 满射。取 $e\in P$ 的开邻域 $U$，使 $p|_U$ 是到开集 $V$ 的微分同胚。对 $a\in P$，

$$p^{-1}\bigl(p(a)V\bigr)=\bigsqcup_{k\in\ker p}akU.$$

> 续见 proofs/imp.lieg-integration.4.md
