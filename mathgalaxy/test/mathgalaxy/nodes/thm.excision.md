# 切除定理　`thm.excision`
切除定理：切去子空间深处的点集不改变相对同调
layer 30 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.excision)　·　[节点索引](../index.md)

设 $U,V\subseteq X$ 的内部覆盖 $X$。则包含映射 $(U,U\cap V)\hookrightarrow(X,V)$ 对每个 $p$ 诱导同构
$$H_p(U,U\cap V;\mathbb Z)\xrightarrow{\ \sim\ }H_p(X,V;\mathbb Z).$$

等价地，若 $Z\subseteq A\subseteq X$ 且 $\overline Z\subseteq\operatorname{int}A$，则包含映射诱导同构
$$H_p(X\setminus Z,A\setminus Z;\mathbb Z)\xrightarrow{\ \sim\ }H_p(X,A;\mathbb Z).$$

特别地，若 $C\subseteq X$ 闭，$U$ 是含 $C$ 的开集，则包含映射诱导同构 $H_p(U,U\setminus C;\mathbb Z)\cong H_p(X,X\setminus C;\mathbb Z)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.excision.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.excision.4.md)

refs: A. Hatcher, Algebraic Topology, §2.1, Theorem 2.20 and Proposition 2.21, pp. 119–124（下文用五引理比较商链）

> 说明见 `notes/thm.excision.md`

引用：`thm.excision`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
