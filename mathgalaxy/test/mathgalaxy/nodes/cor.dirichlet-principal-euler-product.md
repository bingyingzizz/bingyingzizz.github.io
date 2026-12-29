# 主特征标的 L 函数　`cor.dirichlet-principal-euler-product`
主 Dirichlet 特征标的 L 函数与 Riemann ζ 函数
layer 33 · 推论 · 数论函数与素数分布 · 数论+数学分析
[在星图里打开](../#n=cor.dirichlet-principal-euler-product)　·　[节点索引](../index.md)

所属主题 · [Dirichlet L 函数的 Euler 乘积](./prop.dirichlet-euler-product.md)

设 $\chi_0$ 是模 $n\ge1$ 的主 Dirichlet 特征标。对 $\operatorname{Re}s>1$，有
$$L(s,\chi_0)=\zeta(s)\prod_{p\mid n}(1-p^{-s}).$$
其中 $p$ 遍历 $n$ 的互异素因子；$n=1$ 时右侧有限乘积为空积 $1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.dirichlet-principal-euler-product.2.md)

refs: A. V. Sutherland, MIT 18.785 Number Theory I (Fall 2016), Lecture 18, §18.4, p. 11, following Definition 18.29, https://math.mit.edu/classes/18.785/2016fa/LectureNotes18.pdf#page=11

## 说明
例如模 $2$ 的主特征标满足 $L(s,\chi_0)=(1-2^{-s})\zeta(s)$。有限修正因子在 $\operatorname{Re}s>1$ 均非零。

引用：`cor.dirichlet-principal-euler-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
