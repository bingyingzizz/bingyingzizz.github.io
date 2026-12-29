# 按良序逐项收缩，在极限步用点有限性
`imp.ac-shrink` · 推出 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.recursion-wellorder` 超限递归 + `thm.ordinal-induction` 序数上的超限归纳 + `prop.normal-shrink` 正规空间的邻域收缩判据 + `def.point-finite-family` 点有限族 + `def.locally-finite-family` 局部有限族 → `lem.shrink` 收缩引理

由良序定理给指标集赋予良序，再以其序型重新编号，写成 $i<\kappa$。同时良序化拓扑中的开集，以便每次有多个可选开集时取最小者。按良序递归定义下述开集。为使规则对任意初段都有定义，若初段有非开集或本步无合适开集，就暂取空集。以下用超限归纳证明实际构造中不会用到这个备用规则，且对所有 $\alpha\le\kappa$ 维持覆盖

$$\mathcal W_\alpha=\{V_j:j<\alpha\}\cup\{U_k:\alpha\le k<\kappa\}.$$

初始即原覆盖。在第 $i$ 步令

$$A_i=X\setminus\left(\bigcup_{j<i}V_j\ \cup\ \bigcup_{i<k<\kappa}U_k\right).$$

> 续见 proofs/imp.ac-shrink.2.md
