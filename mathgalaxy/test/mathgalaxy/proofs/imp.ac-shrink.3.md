# 按良序逐项收缩，在极限步用点有限性
`imp.ac-shrink` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.recursion-wellorder` 超限递归 + `thm.ordinal-induction` 序数上的超限归纳 + `prop.normal-shrink` 正规空间的邻域收缩判据 + `def.point-finite-family` 点有限族 + `def.locally-finite-family` 局部有限族 → `lem.shrink` 收缩引理

取 $\alpha=\kappa$ 就得到所求开覆盖。因每个 $V_i\subseteq U_i$，点有限性保留；若原覆盖局部有限，原先见证局部有限的开邻域也见证新族局部有限。
