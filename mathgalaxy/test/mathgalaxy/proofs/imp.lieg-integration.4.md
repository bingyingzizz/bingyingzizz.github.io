# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.inverse-function` 逆映射定理 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 → `thm.lie-hom-integration` Lie 代数同态的积分

事实上，若 $p(x)=p(a)p(w)$ 且 $w\in U$，则 $k=a^{-1}xw^{-1}\in\ker p$ 且 $x=akw$。若 $akw=ak_1w_1$，其中 $w,w_1\in U$、$k,k_1\in\ker p$，则 $p(w)=p(w_1)$，故 $w=w_1$、$k=k_1$。每个 $akU$ 被 $p$ 微分同胚地映到 $p(a)V$，所以 $p$ 是覆叠映射。

> 续见 proofs/imp.lieg-integration.5.md
