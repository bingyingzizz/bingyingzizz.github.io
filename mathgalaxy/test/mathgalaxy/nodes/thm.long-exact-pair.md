# 对的长正合列　`thm.long-exact-pair`
拓扑对 $(X,A)$ 的长正合列
layer 26 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.long-exact-pair)　·　[节点索引](../index.md)

一般结论 · [长正合列](./thm.long-exact.md)

对任意子空间 $A\subseteq X$，包含和取商诱导的映射与连接同态组成长正合列
$$\cdots\to H_p(A)\to H_p(X)\to H_p(X,A)\xrightarrow{\partial_*} H_{p-1}(A)\to\cdots$$
在零次处以 $H_0(A)\to H_0(X)\to H_0(X,A)\to0$ 结束。对 $p\ge1$，若 $c$ 代表相对闭链，则 $\partial_*[c]=[\partial c]$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.long-exact-pair.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.long-exact-pair.4.md)

refs: A. Hatcher, Algebraic Topology, §2.1, pp. 115–117（任意空间对的相对同调与短正合列），Theorem 2.16（一般链复形的长正合列）

## 说明
这里不要求 $A$ 开或闭。将相对群改用商空间 $X/A$ 的约化同调计算时，才需另行核对相应条件。

引用：`thm.long-exact-pair`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
