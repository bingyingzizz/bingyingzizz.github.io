# 局部有限加细、半空间上的鼓包与按原指标归并
`imp.mf-smooth-partition-unity` · 推出 · strong 边 · 根 `../`

`thm.urysohn-metrization` Урысон 度量化定理 + `prop.metrizable-normal` 可度量化空间的性质 + `def.partition-of-unity` 单位分解 + `lem.shrink` 收缩引理 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.smooth-partition-unity` 光滑单位分解

**归一化与归并。** 由于 $(V_i)$ 局部有限且 $(V_i')$ 覆盖 $M$，$\Psi=\sum_i\psi_i$ 光滑且处处为正。令 $\eta_i=\psi_i/\Psi$，再令
$$\rho_\alpha=\sum_{a(i)=\alpha}\eta_i.$$
空和取零。每点的某个邻域内只需作有限次加法。边界处对这些有限项取共同延拓邻域，再缩小到延拓的分母仍为正，故商与和都光滑。各权重非负且总

> 续见 proofs/imp.mf-smooth-partition-unity.12.md
