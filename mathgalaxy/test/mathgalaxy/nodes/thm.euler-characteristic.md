# Euler 示性数　`thm.euler-characteristic`
Euler 示性数：数单纯形与数 Betti 数给出同一个数
layer 31 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.euler-characteristic)　·　[节点索引](../index.md)

一般结论 · [胞腔 Euler 公式](./thm.cw-euler-characteristic.md)

设 $K$ 是有限单纯复形，$\alpha_p$ 是 $p$ 维单形数，$\beta_p=\operatorname{rank}H_p(K;\mathbb Z)$ 是第 $p$ 个单纯 Betti 数。则
$$\chi(K):=\sum_{p\ge 0}(-1)^p\alpha_p=\sum_{p\ge 0}(-1)^p\beta_p.$$
由同调比较，右端也等于几何实现的整奇异同调秩的交错和。因此它只依赖于实现的同伦型，特别地与有限剖分的选择无关。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euler-characteristic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.euler-characteristic.5.md)

refs: A. Hatcher, Algebraic Topology, §2.1, Theorem 2.27, pp. 128–129；§2.2, Theorem 2.44, pp. 146–147.

> 说明见 `notes/thm.euler-characteristic.md`

引用：`thm.euler-characteristic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
