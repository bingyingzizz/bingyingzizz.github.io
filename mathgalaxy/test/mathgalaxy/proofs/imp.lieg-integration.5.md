# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `thm.lie-hom-integration` Lie 代数同态的积分

**同构情形。** 设 $H$ 也单连通且 $u$ 是同构。对 $u^{-1}$ 用已证部分，得光滑群同态 $E:H\to G$ 满足 $\mathrm dE_e=u^{-1}$。$E\circ F$ 与 $\operatorname{id}_G$ 在单位元处的微分都是恒等，由唯一性两者相等。同理 $F\circ E=\operatorname{id}_H$，故 $F$ 是 Lie 群同构。
