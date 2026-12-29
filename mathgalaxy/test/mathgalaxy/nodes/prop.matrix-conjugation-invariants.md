# 共轭不变多项式的生成元　`prop.matrix-conjugation-invariants`
特征多项式的系数生成矩阵共轭不变量环
layer 39 · 命题 · 流形与向量丛 · 微分几何+抽象代数
[在星图里打开](../#n=prop.matrix-conjugation-invariants)　·　[节点索引](../index.md)

所属主题 · [不变多项式](./def.invariant-polynomial.md)

设 $\mathbb K=\mathbb R$ 或 $\mathbb C$，定义多项式函数 $c_j$ 为
$$\det(tI+A)=\sum_{j=0}^k c_j(A)t^{k-j}.$$
矩阵元的多项式 $P$ 在共轭下不变，当且仅当 $P\in\mathbb K[c_1,\ldots,c_k]$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.matrix-conjugation-invariants.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.matrix-conjugation-invariants.4.md)

refs: L. W. Tu, Differential Geometry, GTM 275, §23.1, Examples 23.1–2, Theorem 23.4 and Appendix B, Theorems B.10 and B.17

## 说明
这里取 $tI+A$，故 $c_1(A)=\operatorname{tr}A$ 且 $c_k(A)=\det A$。若改用 $tI-A$，第 $j$ 个系数多出因子 $(-1)^j$。

引用：`prop.matrix-conjugation-invariants`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
