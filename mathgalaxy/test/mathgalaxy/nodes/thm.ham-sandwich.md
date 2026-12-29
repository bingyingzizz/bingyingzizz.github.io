# 火腿三明治定理　`thm.ham-sandwich`
火腿三明治定理：一个平面同时平分三块体
layer 42 · 定理 · 复分析的拓扑应用 · 复变函数
[在星图里打开](../#n=thm.ham-sandwich)　·　[节点索引](../index.md)

设 $A_{1}, A_{2}, A_{3} \subset \mathbb{R}^{3}$ 是**有界 Lebesgue 可测集**（体积取三维 Lebesgue 测度）。则存在一个平面 $P$，使每个 $A_{i}$ 的体积被 $P$ 两侧**平分**：

$$\operatorname{vol}\left(A_{i} \cap P^{+}\right) = \operatorname{vol}\left(A_{i} \cap P^{-}\right)$$

对 $i = 1, 2, 3$ 同时成立。这里 $P^+$ 和 $P^-$ 表示平面两侧的闭半空间。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.ham-sandwich.2.md)

refs: Jiří Matoušek, Using the Borsuk–Ulam Theorem (Springer, 2003), §3.1, Theorem 3.1.1, pp. 47–48（一般有限 Borel 测度版本；本图给有界集合的二维 Borsuk–Ulam 证明）。

> 说明见 `notes/thm.ham-sandwich.md`

引用：`thm.ham-sandwich`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
