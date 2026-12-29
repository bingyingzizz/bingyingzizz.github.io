# Gram–Schmidt 正交化　`thm.gram-schmidt`
Gram–Schmidt 正交化（标准正交基存在）
layer 25 · 定理 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=thm.gram-schmidt)　·　[节点索引](../index.md)

设 $(v_1, \ldots, v_k)$ 是内积空间 $V$ 中线性无关的向量组。则存在标准正交组 $(e_1, \ldots, e_k)$ 与上三角的可逆系数关系，使

$$\operatorname{span}(e_1, \ldots, e_j) = \operatorname{span}(v_1, \ldots, v_j), \qquad j = 1, \ldots, k.$$

特别地：**每个有限维内积空间都有标准正交基**（任一基都可以被正交化）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.gram-schmidt.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.gram-schmidt.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.32, 6.35–6.36

## 说明
每一步减去沿已有标准正交方向的分量。算法要求非零向量有正范数。对一般对称双线性型，非零向量也可能与自身正交，因而不能直接沿用归一化步骤。

引用：`thm.gram-schmidt`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
