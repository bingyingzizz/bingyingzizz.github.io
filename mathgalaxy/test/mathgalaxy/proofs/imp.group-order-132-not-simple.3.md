# 按元素的阶计数，迫使 Sylow 2 子群唯一
`imp.group-order-132-not-simple` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.sylow` Sylow 定理 + `thm.lagrange` Lagrange 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 → `prop.group-order-132-not-simple` 132 阶群不是单群

**剩余元素。** 除去 $120+8$ 个元素后恰好剩 $4$ 个，其中包括单位元。由 Lagrange 定理，每个 Sylow $2$-子群都包含在这四个元素组成的集合中，且自身就有 $4$ 个元素。因此它唯一，矛盾。

> 设 $G$ 是有限群且 $|G|=132=2^2\cdot 3\cdot 11$。则 $G$ 不是单群，即 $G$ 含有既不平凡也不等于 $G$ 的正规子群。
