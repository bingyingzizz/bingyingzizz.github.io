# 用坐标泛函分离向量，并检验无限维的满射性
`imp.evaluation-bidual` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.linear-hom-operations` 线性映射的运算 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `cor.linear-full-rank` 秩与单满射判据 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.basis-unique-expansion` 基的唯一表示判据 → `prop.evaluation-bidual` 求值映射与代数双对偶

无限维时取无限基 $(e_i)_{i\in I}$。对每个 $i$，把 $e_i$ 送到 $1$、其他基向量送到 $0$ 并线性延拓，得坐标泛函。令 $D$ 为这些泛函的有限线性组合全体，由 `prop.subspace-intersection-span`，这是子空间。令 $\psi(e_i)=1$ 对所有 $i$ 成立并线性延拓。$D$ 中每个泛函只

> 续见 proofs/imp.evaluation-bidual.4.md
