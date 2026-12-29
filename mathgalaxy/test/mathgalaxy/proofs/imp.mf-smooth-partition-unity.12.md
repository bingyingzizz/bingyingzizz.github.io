# 局部有限加细、半空间上的鼓包与按原指标归并
`imp.mf-smooth-partition-unity` · 推出 · strong 边 · 根 `../`

`thm.urysohn-metrization` Урысон 度量化定理 + `prop.metrizable-normal` 可度量化空间的性质 + `def.partition-of-unity` 单位分解 + `lem.shrink` 收缩引理 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.smooth-partition-unity` 光滑单位分解

和为一。由 `prop.locally-finite-closure`，局部有限闭集族的任意子族之并是闭集，故
$$\operatorname{supp}\rho_\alpha\subseteq\bigcup_{a(i)=\alpha}\operatorname{supp}\eta_i\subseteq U_\alpha.$$
每点有邻域只与有限多个 $V_i$ 相交，因此也只与有限多个原指标的支撑相交。于是 `def.partition-of-unity` 的三项条件都成立，且权函数光滑，

> 续见 proofs/imp.mf-smooth-partition-unity.13.md
