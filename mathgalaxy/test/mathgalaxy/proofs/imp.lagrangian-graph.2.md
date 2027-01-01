# 拉回典范一形式并局部反演投影
`imp.lagrangian-graph` · 推出 · strong 边 · 根 `../`

`def.lagrangian-submanifold` Lagrange 子流形 + `prop.cotangent-symplectic` 余切丛的典范辛形式 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `thm.inverse-function` 逆映射定理 + `lem.poincare-lemma` Poincaré 引理 + `prop.cotangent-tautological-properties` 典范一形式的局部表示与拉回 → `prop.lagrangian-graph` Lagrange 图判据

总空间的一半，且由 `prop.cotangent-tautological-properties`，$\alpha^*\lambda=\alpha$。拉回与外微分交换，因此图为 Lagrange 子流形当且仅当 $\mathrm d\alpha=0$，特别适用于 $\alpha=\mathrm dF$。对余切纤维，底坐标恒定，故辛形式限制为零，且维数为底空间维数，故也是 Lagrange 子流形。任一图上投影的微分可逆。反过来若这一微分可逆，在局部坐标中用逆映射定理得到一个截面，其

> 续见 proofs/imp.lagrangian-graph.3.md
