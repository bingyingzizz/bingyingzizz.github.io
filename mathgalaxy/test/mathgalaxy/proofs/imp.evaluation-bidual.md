# 用坐标泛函分离向量，并检验无限维的满射性
`imp.evaluation-bidual` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-hom-operations` 线性映射的运算 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `cor.linear-full-rank` 秩与单满射判据 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.basis-unique-expansion` 基的唯一表示判据 → `prop.evaluation-bidual` 求值映射与代数双对偶

固定 $v$ 时，由泛函的逐点运算，$\eta_V(v)$ 对泛函线性。固定 $\varphi$ 时，$\varphi(av+w)=a\varphi(v)+\varphi(w)$，故 $\eta_V$ 本身也线性。由线性延拓定理，任意指定各基向量上的值，都能唯一延拓成线性泛函。任给 $v\ne0$，把它扩充为一组基，取在 $v$ 上为 $1$、

> 续见 proofs/imp.evaluation-bidual.2.md
