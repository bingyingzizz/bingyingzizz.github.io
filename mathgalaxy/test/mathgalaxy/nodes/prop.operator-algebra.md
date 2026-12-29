# 算子乘法的范数不等式　`prop.operator-algebra`
复合与算子范数：$\|vu\| \le \|v\|\,\|u\|$
layer 25 · 命题 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=prop.operator-algebra)　·　[节点索引](../index.md)

所属主题 · [有界线性算子](./def.bounded-operator.md)

设 $E,F,G$ 为同一标量域上的赋范空间。两个算子空间的积取两个坐标的算子范数距离的最大值。复合是联合连续的双线性映射

$$B(F,G)\times B(E,F)\longrightarrow B(E,G),\qquad (v,u)\longmapsto v\circ u,$$

满足 $\|v\circ u\|\le\|v\|\,\|u\|$。特别地，$B(E)=B(E,E)$ 以复合为乘法成为赋范代数；若 $E\ne\{0\}$，则 $\|\mathrm{id}_E\|=1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.operator-algebra.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.operator-algebra.5.md)

refs: MIT 18.102, Introduction to Functional Analysis (2021), Lecture 2, p. 5 (operator norm estimate)

> 说明见 `notes/prop.operator-algebra.md`

引用：`prop.operator-algebra`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
