# 用光滑单位分解加权局部内积
`imp.mf-bundle-metric` · 推出 · strong 边 · 根 `../`

`def.vector-bundle` 向量丛 + `def.bundle-section` 丛的截面 + `def.inner-product` 内积 + `thm.smooth-partition-unity` 光滑单位分解 + `def.riemannian-metric` Riemann 度量 + `def.fiber-metric` 纤维度量 → `prop.bundle-metric` 纤维度量的存在性

**局部与全局检验。** 为验证 `def.fiber-metric` 的光滑性条件，若只检验全局截面，设 $s,t$ 是开集 $U$ 上的局部截面，$p\in U$。对开覆盖 $U,M\setminus\{p\}$ 取光滑单位分解，属于 $U$ 的权重 $\rho$ 在 $p$ 附近恒为 $1$，因为另一项的支集不含 $p$。将 $\rho s,\rho t$ 在 $U$ 外延拓为零，由支集条件得到两个全局光滑截面，它们的配对在 $p$ 附近就是原配对。反向取 

> 续见 proofs/imp.mf-bundle-metric.2.md
