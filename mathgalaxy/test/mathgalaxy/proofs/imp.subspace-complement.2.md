# 扩充基，再逐个陪集选取唯一代表
`imp.subspace-complement` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `prop.basis-unique-expansion` 基的唯一表示判据 + `prop.direct-sum-criterion` 直和的唯一分解判据 + `prop.quotient-vs-construction` 商空间运算与自然投影 + `prop.subspace-intersection-span` 子空间的交与张成 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 → `prop.subspace-complement` 补空间的存在与商空间的实现

对任一补空间 $W$，自然投影在 $W$ 上仍线性。每个陪集 $(u+w)+U=w+U$ 都被取到，而映到零的 $w$ 属于 $W\cap U=\{0\}$。由核判据，限制映射也是单射，故为线性同构。

> 每个子空间都有补空间，任意维时用选择公理。自然投影把每个补空间线性同构地映到商空间。
