# 正则特征标的分解　`cor.regular-character-decomposition`
正则表示按不可约维数分解
layer 26 · 推论 · 群与代数表示 · 抽象代数
[在星图里打开](../#n=cor.regular-character-decomposition)　·　[节点索引](../index.md)

所属主题 · [正则表示](./ex.regular-representation.md)

设 $G$ 是有限群，$F$ 是代数闭域且 $|G|\cdot1_F\ne0$。令 $V_i$ 遍历互不同构的不可约表示，$d_i=\dim_F V_i$。则
$$F[G]\cong\bigoplus_i V_i^{\oplus d_i},\qquad |G|=\sum_i d_i^2.$$
正则特征标满足
$$\chi_{\mathrm{reg}}(g)=\sum_i (d_i\cdot1_F)\chi_{V_i}(g)=\begin{cases}|G|\cdot1_F&g=1,\\0&g\ne1.\end{cases}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.regular-character-decomposition.2.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, Theorem 3.1(ii), p. 33 and §3.2, p. 34（正则特征标逐项求迹）

## 说明
比较维数得到的是整数等式。特征标关系则取值于 $F$，在正特征下只能读出重数的剩余类。实际重数 $d_i$ 等于第 $i$ 个矩阵块的列数。

引用：`cor.regular-character-decomposition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
