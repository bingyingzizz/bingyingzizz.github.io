# 将余向量作用于投影的微分
`imp.sm-canonical` · 推出 · strong 边 · 根 `../`

`def.cotangent-bundle` 余切丛 + `prop.cotangent-bundle-smooth` 余切丛的换卡公式 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `def.pullback-form-manifold` 流形上微分形式的拉回 → `prop.cotangent-symplectic` 余切丛的典范辛形式

由 `prop.cotangent-bundle-smooth`，底坐标 $q_i$ 与余向量分量 $p_i$ 合成余切丛的光滑坐标，光滑一形式恰为光滑截面。投影的微分保留底坐标分量，故 $\lambda_\xi(v)=\sum_i p_i\,\mathrm dq_i(v)$，这也证明光滑性。用外微分乘积律得所列二形式，由 $\mathrm d^2=0$ 知其闭。与分量为 $(a,b)$ 的切向量内乘得 $\sum_i(a_i\,\mathrm dp_i-b_i\,\mathrm dq_i)$，仅当 $a=b=0$ 时为零，故非退化。又 $\pi\circ\alpha=\mathrm{id}_Q$，由拉回的定义和链式法则，$(\alpha^*\lambda)_q(u)=\alpha_q(\mathrm d\pi_{\alpha_q}\mathrm d\alpha_q u)=\alpha_q(u)$，式中 $\mathrm d\alpha_q$ 

> 续见 proofs/imp.sm-canonical.2.md
