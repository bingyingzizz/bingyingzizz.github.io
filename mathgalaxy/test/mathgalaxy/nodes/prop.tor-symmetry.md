# 挠积的对称性　`prop.tor-symmetry`
交换环上挠积对两个变量对称
layer 33 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.tor-symmetry)　·　[节点索引](../index.md)

一般结论 · [反环上的挠积换序](./prop.tor-opposite.md)
所属主题 · [挠积](./def.tor.md)

设 $R$ 是交换含幺环，$M,N$ 是 $R$-模。对每个 $n\ge0$ 有自然同构
$$\operatorname{Tor}_n^R(M,N)\cong\operatorname{Tor}_n^R(N,M).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tor-symmetry.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, §3.1, Remark (Balancing Tor), p. 67

## 说明
计算时可选较容易消解的变量，见 `prop.tor-balanced`。用短正合列 $0\to I\to R\to R/I\to0$ 作为投射消解时，还须验证 $I$ 投射。忽略这个条件可能漏掉全部高次挠积，见 `ex.tor-dual-numbers`。

引用：`prop.tor-symmetry`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
