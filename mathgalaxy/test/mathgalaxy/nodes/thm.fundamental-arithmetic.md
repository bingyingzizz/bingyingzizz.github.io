# 算术基本定理　`thm.fundamental-arithmetic`
唯一分解：大于一的整数有唯一素因子分解
layer 20 · 定理 · 整除与同余 · 数论
[在星图里打开](../#n=thm.fundamental-arithmetic)　·　[节点索引](../index.md)

一般结论 · [主理想整环是唯一分解整环](./thm.pid-is-ufd.md)

每个整数 $n > 1$ 都能唯一地写成

$$n = p_{1}^{e_{1}} p_{2}^{e_{2}} \cdots p_{r}^{e_{r}},$$

其中 $p_{1} < p_{2} < \cdots < p_{r}$ 是素数，$e_{i} \in \mathbb{Z}_{\ge 1}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.fundamental-arithmetic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.fundamental-arithmetic.4.md)

refs: 华罗庚《数论导引》第一章；F. Al-Faisal, PMATH 340 Elementary Number Theory (2026-09-14), Theorem 5.2, pp. 27–28, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf

## 说明
存在性用强归纳，唯一性用 `lem.euclid-prime-divisor`。整数 $1$ 对应空积，负整数则先提出符号。多项式的情形见 `thm.poly-ufd`。

引用：`thm.fundamental-arithmetic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
