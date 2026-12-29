# 隐函数定理（Banach 版）　`thm.implicit-function-banach`
Banach 空间上的隐函数定理
layer 33 · 定理 · 多元微分 · 数学分析
[在星图里打开](../#n=thm.implicit-function-banach)　·　[节点索引](../index.md)

特例 · [隐函数定理](./thm.implicit-function.md)

设 $E,F,G$ 是同一标量域上的 Banach 空间，$U\subseteq E\times F$ 开，$F_0:U\to G$ 是 $C^1$ 映射。设 $(a,b)\in U$，$F_0(a,b)=0$，且对第二个变量的 Fréchet 偏导数 $D_yF_0(a,b):F\to G$ 是拓扑线性同构。

则存在开邻域 $V\ni a$、$W\ni b$，满足 $V\times W\subseteq U$，以及唯一的 $C^1$ 映射 $g:V\to W$，使 $g(a)=b$ 且在 $V\times W$ 中 $F_0(x,y)=0$ 当且仅当 $y=g(x)$。此外，

$$Dg(x)=-\bigl(D_yF_0(x,g(x))\bigr)^{-1}D_xF_0(x,g(x)).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.implicit-function-banach.2.md)

refs: O. E. Lanford III, Lectures on Dynamical Systems, §3.3, Theorem 3.3.1 and Corollary 3.3.2

> 说明见 `notes/thm.implicit-function-banach.md`

引用：`thm.implicit-function-banach`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
