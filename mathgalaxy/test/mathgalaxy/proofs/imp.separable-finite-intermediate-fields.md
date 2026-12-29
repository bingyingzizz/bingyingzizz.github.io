# 嵌入有限 Galois 闭包后用子群计数
`imp.separable-finite-intermediate-fields` · 推出 · strong 边 · 根 `../`

`prop.separable-normal-closure` 有限可分扩张的正规闭包是 Galois 扩张 + `thm.galois-correspondence` Galois 基本定理 → `cor.separable-finite-intermediate-fields` 有限可分扩张只有有限个中间域

由 `prop.separable-normal-closure` 取正规闭包 $L$，则 $L/F$ 是有限 Galois 扩张。

在 `thm.galois-correspondence` 的次数公式中取中间域为 $F$，可知群阶等于扩张次数，故 $\operatorname{Gal}(L/F)$ 有限。由同一定理，$L/F$ 的中间域与这个有限群的子群一一对应，故只有有限多个。$K/F$ 的每个中间域都是其中之一。∎

> 结论：有限可分扩张 $K/F$ 只有有限多个中间域，个数不超过 $\operatorname{Gal}(L/F)$ 的子群个数，其中 $L$ 是 $K/F$ 的正规闭包。
