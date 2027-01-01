# 积分图像子代数，再证第一投影是单层覆叠
`imp.lieg-integration` · 推出 · strong 边 · 根 `../`

`thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 + `prop.differential-chain-rule` 切映射的链式法则 + `def.covering-space` 覆叠空间 + `def.simply-connected` 单连通 + `prop.covering-index` 覆叠的指数 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `thm.lie-hom-integration` Lie 代数同态的积分

**图像子群。** $G\times H$ 按分量相乘是 Lie 群，$T_{(e,e)}(G\times H)=T_eG\oplus T_eH$。两个投影是光滑群同态，由 `prop.lie-group-hom-differential` 它们的微分保括号，故 $\operatorname{Lie}(G\times H)$ 的括号按分量计算。因为 $u$ 保括号，

$$\mathfrak p=\{(v,u(v)):v\in\operatorname{Lie}(G)\}$$

> 续见 proofs/imp.lieg-integration.2.md
