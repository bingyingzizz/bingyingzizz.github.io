# 两个有限子群乘积的元素个数　`prop.finite-subgroup-product-cardinality`
两个有限子群乘积的元素个数
layer 19 · 命题 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=prop.finite-subgroup-product-cardinality)　·　[节点索引](../index.md)

所属主题 · [子群](./def.subgroup.md)

设 $H,K$ 是任意群 $G$ 的有限子群，$HK=\{hk:h\in H,\ k\in K\}$。则
$$|HK|=\frac{|H|\,|K|}{|H\cap K|},$$
不要求 $HK$ 是子群。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.finite-subgroup-product-cardinality.2.md)

refs: J. S. Milne, Group Theory (v4.01), Exercise 4-18(c), p. 75（双陪集计数公式取单位元）

## 说明
例如在 $S_3$ 中取 $H=\langle(1\,2)\rangle$、$K=\langle(2\,3)\rangle$。乘积有四个元素，而四不整除六，由 `thm.lagrange` 知它不是子群。

引用：`prop.finite-subgroup-product-cardinality`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
