# 子集与二值映射的对应　`prop.power-set-binary-functions`
幂集与取值为 $0,1$ 的映射之间的双射
layer 7 · 命题 · 集合的构造 · 集合论
[在星图里打开](../#n=prop.power-set-binary-functions)　·　[节点索引](../index.md)

所属主题 · [幂集 𝒫(X)](./def.power-set.md)

设 $X$ 是集合，$0$ 与 $1$ 是两个不同的元素，$\{0,1\}^X$ 表示全体映射 $X\to\{0,1\}$ 组成的集合。对 $S\subseteq X$，令
$$\chi_S(x)=\begin{cases}1,&x\in S,\\0,&x\notin S\end{cases}\qquad(x\in X).$$
则 $S\mapsto\chi_S$ 是从 $\mathcal P(X)$ 到 $\{0,1\}^X$ 的双射，其逆映射把 $f$ 送到原像 $f^{-1}(\{1\})$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.power-set-binary-functions.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.power-set-binary-functions.5.md)

refs: T. Leinster, Basic Category Theory, arXiv:1612.09375v2, §3.1, p. 69（幂集与到二元集的映射之间的双射；ZF 中的逐步验证为自证）

> 说明见 `notes/prop.power-set-binary-functions.md`

引用：`prop.power-set-binary-functions`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
