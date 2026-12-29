# 特征标表的加权列正交关系　`prop.character-table-columns`
不可约特征标的列正交与中心化子阶
layer 40 · 命题 · 特征标与特征标表 · 抽象代数
[在星图里打开](../#n=prop.character-table-columns)　·　[节点索引](../index.md)

所属主题 · [特征标表](./def.character-table.md)

设 $G$ 为有限群，$F$ 是代数闭域且 $|G|\cdot1_F\ne0$。取各同构类不可约表示的特征标 $\chi_i$，各共轭类 $C_j$ 的代表为 $g_j$。则
$$\sum_i\chi_i(g_j^{-1})\chi_i(g_k)=\begin{cases}|C_G(g_j)|\cdot1_F,&j=k,\\0,&j\ne k.\end{cases}$$
其中 $C_G(g_j)$ 是群中的中心化子。对 $F=\mathbb C$，左边等于 $\sum_i\overline{\chi_i(g_j)}\chi_i(g_k)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.character-table-columns.2.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, §3.5, Theorem 3.9 and Remark, p. 38（复值列正交及由行正交推导）；这里以取逆矩阵另证群阶可逆的代数闭域情形。

> 说明见 `notes/prop.character-table-columns.md`

引用：`prop.character-table-columns`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
