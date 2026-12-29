# 反环上的挠积换序　`prop.tor-opposite`
交换挠积的两个变量时改用反环
layer 32 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.tor-opposite)　·　[节点索引](../index.md)

特例 · [挠积的对称性](./prop.tor-symmetry.md)
所属主题 · [挠积](./def.tor.md)

设 $M$ 是右 $R$-模，$N$ 是左 $R$-模。把 $N$ 看成右 $R^{\mathrm{op}}$-模，把 $M$ 看成左 $R^{\mathrm{op}}$-模。对每个 $n\ge0$ 都有自然同构
$$\operatorname{Tor}_n^R(M,N)\cong\operatorname{Tor}_n^{R^{\mathrm{op}}}(N,M).$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.cyclic-dimension-tests`](../nodes/prop.cyclic-dimension-tests.md) 循环模检测维数

- …另有出边，续页见 [第 3 页](./prop.tor-opposite.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tor-opposite.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, Theorem 2.7.2, pp. 58–59（双边计算，反环换序由下证推出）

引用：`prop.tor-opposite`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
