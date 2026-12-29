# 用坐标泛函分离向量，并检验无限维的满射性
`imp.evaluation-bidual` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-hom-operations` 线性映射的运算 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `cor.linear-full-rank` 秩与单满射判据 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.basis-unique-expansion` 基的唯一表示判据 → `prop.evaluation-bidual` 求值映射与代数双对偶

在其他基向量上为零的坐标泛函，故 $\eta_V(v)\ne0$。由核判据，求值映射是单射。有限维时用两次对偶基展开得 $\dim V^{\ast\ast}=\dim V$，由 `cor.linear-full-rank`，等维有限维空间间的单射就是同构。

> 续见 proofs/imp.evaluation-bidual.3.md
