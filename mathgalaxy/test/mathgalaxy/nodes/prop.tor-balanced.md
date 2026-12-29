# 挠积的双边算法　`prop.tor-balanced`
任意含幺环上的挠积可用任一侧的投射消解计算
layer 31 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.tor-balanced)　·　[节点索引](../index.md)

设 $M$ 是右 $R$-模，$N$ 是左 $R$-模，$P\to M$ 与 $Q\to N$ 为投射消解。则有自然同构
$$\operatorname{Tor}^R_n(M,N)\cong H_n(P\otimes_R N)\cong H_n(M\otimes_R Q).$$
因此挠积在任一变量上给出张量函子的左导出函子，并把短正合列送到同调长正合列。特别地，$\operatorname{Tor}_0^R(M,N)\cong M\otimes_R N$，负次挠积为零。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.tor-opposite`](../nodes/prop.tor-opposite.md) 反环上的挠积换序

- …另有出边，续页见 [第 4 页](./prop.tor-balanced.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tor-balanced.2.md)

refs: Weibel, An Introduction to Homological Algebra, Theorems 2.4.6, 2.7.2, pp. 45–46, 58–59

引用：`prop.tor-balanced`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
