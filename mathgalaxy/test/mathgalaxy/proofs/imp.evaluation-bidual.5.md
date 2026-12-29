# 用坐标泛函分离向量，并检验无限维的满射性
`imp.evaluation-bidual` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-hom-operations` 线性映射的运算 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `cor.linear-full-rank` 秩与单满射判据 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.basis-unique-expansion` 基的唯一表示判据 → `prop.evaluation-bidual` 求值映射与代数双对偶

延拓，得到 $V^{\ast}$ 上的线性泛函。若 $L=\eta_V(v)$，则每个坐标泛函在 $v$ 上都为零，由 `prop.basis-unique-expansion`，其展开系数全为零，故 $v=0$，这与 $L(\psi)=1$ 矛盾。

> 到双对偶空间的求值映射线性。有限维时它是线性同构，无限维时在选择公理下单射而不满射。
