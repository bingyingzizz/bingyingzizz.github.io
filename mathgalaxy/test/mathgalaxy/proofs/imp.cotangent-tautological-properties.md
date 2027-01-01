# 将投影的微分代入余向量并沿截面拉回
`imp.cotangent-tautological-properties` · 推出 · strong 边 · 根 `../`

`def.cotangent-tautological-one-form` 余切丛的典范一形式 + `prop.cotangent-bundle-smooth` 余切丛的换卡公式 + `prop.differential-chain-rule` 切映射的链式法则 + `def.pullback-form-manifold` 流形上微分形式的拉回 → `prop.cotangent-tautological-properties` 典范一形式的局部表示与拉回

由 `prop.cotangent-bundle-smooth`，底坐标 $q_i$ 与余向量分量 $p_i$ 合成余切丛的光滑坐标，光滑一形式恰为光滑截面。投影的微分保留底坐标分量，故 $\lambda_\xi(v)=\sum_i p_i\,\mathrm dq_i(v)$，这也证明光滑性。又 $\pi\circ\alpha=\mathrm{id}_Q$，由拉回的定义和链式法则，$(\alpha^*\lambda)_q(u)=\alpha_q(\mathrm d\pi_{\alpha_q}\mathrm d\alpha_q u)=\alpha_q(u)$，式中 $\mathrm d\alpha_q$ 表示截面的切映射。
