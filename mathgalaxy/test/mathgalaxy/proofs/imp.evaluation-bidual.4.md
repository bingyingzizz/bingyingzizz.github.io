# 用坐标泛函分离向量，并检验无限维的满射性
`imp.evaluation-bidual` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-hom-operations` 线性映射的运算 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `cor.linear-full-rank` 秩与单满射判据 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.basis-unique-expansion` 基的唯一表示判据 → `prop.evaluation-bidual` 求值映射与代数双对偶

在有限多个基向量上非零。因 $I$ 无限，$\psi\notin D$。因此 $D\cap K\psi=\{0\}$。在 $D+K\psi$ 上令 $L(d+c\psi)=c$，分解唯一保证了这个定义无歧义，按分量运算可知它线性。把该子空间的一组基扩充为对偶空间的基，在新增基向量上令值为零。再次用基上的线性

> 续见 proofs/imp.evaluation-bidual.5.md
