# 局部有限加细、半空间上的鼓包与按原指标归并
`imp.mf-smooth-partition-unity` · 推出 · strong 边 · 根 `../`

`thm.urysohn-metrization` Урысон 度量化定理 + `prop.metrizable-normal` 可度量化空间的性质 + `def.partition-of-unity` 单位分解 + `lem.shrink` 收缩引理 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.smooth-partition-unity` 光滑单位分解

**空流形与零维。** 若 $M=\emptyset$，在每个指标上取空函数即可，空覆盖也满足逐点条件。若 $n=0$ 且 $M$ 非空，每个单点开。对每个 $p$ 选 $a(p)$ 使 $p\in U_{a(p)}$，令 $\rho_\alpha$ 为 $a^{-1}(\{\alpha\})$ 的示性函数。这些集合既开又闭，每点的单点邻域恰与一个支撑相交，故得到所求分解。以下设 $n>0$。

> 续见 proofs/imp.mf-smooth-partition-unity.2.md
