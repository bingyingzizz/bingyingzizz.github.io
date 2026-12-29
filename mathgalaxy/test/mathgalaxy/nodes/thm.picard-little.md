# Picard 小定理　`thm.picard-little`
Picard 小定理：非常数整函数至多漏掉一个值
layer 50 · 定理 · 解析延拓与整函数 · 复变函数
[在星图里打开](../#n=thm.picard-little)　·　[节点索引](../index.md)

设 $f$ 是整函数且**不是常数**。则 $f$ 取遍 $\mathbb{C}$ 中除**至多一个**点以外的所有值。

即 $\#(\mathbb C\setminus f(\mathbb C))\le1$。

例：$e^{z}$ 漏掉 $0$（且 $0$ 确实取不到），一个不多不少。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.picard-little.2.md)

refs: A. Eremenko, The work of Walter Bergweiler in value distribution of meromorphic functions (2024), pp. 1–2；Y.-T. Siu, Weierstrass and Hadamard Factorization of Entire Functions, Harvard Math 213a (2024), pp. 22–23 (finite order)

## 说明
有限阶情形可以直接用 Hadamard 分解处理。若阶为无穷大，则 $f(1/z)$ 在原点必有本性奇点，可以应用 Picard 大定理。

引用：`thm.picard-little`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
