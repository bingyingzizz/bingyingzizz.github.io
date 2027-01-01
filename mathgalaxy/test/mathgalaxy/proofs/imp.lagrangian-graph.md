# 拉回典范一形式并局部反演投影
`imp.lagrangian-graph` · 推出 · strong 边 · 根 `../`

`def.lagrangian-submanifold` Lagrange 子流形 + `prop.cotangent-symplectic` 余切丛的典范辛形式 + `prop.differential-chain-rule` 切映射的链式法则 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `thm.inverse-function` 逆映射定理 + `lem.poincare-lemma` Poincaré 引理 + `prop.cotangent-tautological-properties` 典范一形式的局部表示与拉回 → `prop.lagrangian-graph` Lagrange 图判据

记投影为 $\pi$。由 `prop.cotangent-symplectic`，标准辛形式为典范一形式 $\lambda$ 的负外微分。按 `def.lagrangian-submanifold` 的条件检查截面 $\alpha:Q\to T^*Q$。由 $\pi\circ\alpha=\mathrm{id}_Q$ 和链式法则，$\mathrm d\pi$ 给出 $\alpha$ 的切映射的左逆，故该切映射处处单射。$\pi$ 在像 $\alpha(Q)$ 上的限制连续，且是 $\alpha$ 的逆，故 $\alpha$ 是到像的同胚，这里像取子空间拓扑。图的维数是

> 续见 proofs/imp.lagrangian-graph.2.md
