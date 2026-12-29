# 扩充基，再逐个陪集选取唯一代表
`imp.subspace-complement` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.basis-unique-expansion` 基的唯一表示判据 + `prop.direct-sum-criterion` 直和的唯一分解判据 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 → `prop.subspace-complement` 补空间的存在与商空间的实现

取 $U$ 的基 $B$，用基扩充定理扩成 $V$ 的基 $B\sqcup C$。这两次取基在一般情形用到选择公理。令 $W$ 为 $C$ 的线性张成，由 `prop.subspace-intersection-span`，它是子空间。将每个向量的有限基展开按 $B,C$ 分组得到 $u+w$。由基展开的唯一性，两部分的系数都唯一确定，因而分解唯一。由直和的唯一分解判据，$V=U\oplus W$。

> 续见 proofs/imp.subspace-complement.2.md
