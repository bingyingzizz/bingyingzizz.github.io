# 相似　`def.similarity`
相似
layer 11 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.similarity)　·　[节点索引](../index.md)

相关性质与结果 · [基变换与相似](./thm.change-of-basis.md) · [相似矩阵有相同的极小多项式](./prop.similar-minimal.md)

若同阶方阵 $A,B$ 满足 $B=P^{-1}AP$，其中 $P$ 为可逆矩阵，称它们**相似**，记作 $A\sim B$。

## 为什么成立（入边，证明在 proofs/）
- [`def.equivalent-matrices`](../nodes/def.equivalent-matrices.md) 相抵矩阵（等价矩阵）：ana.equivmat-similarity　[proofs/ana.equivmat-similarity.md](../proofs/ana.equivmat-similarity.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.similarity.3.md)

refs: Hoffman and Kunze, Linear Algebra, 2nd ed., Ch. 3, §3.4 and Ch. 6, §6.3

- …另有入边，续页见 [第 2 页](./def.similarity.2.md)

## 说明
相似使用同一次换基。相抵允许左右独立变换。例如 $I_2$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 都满秩，但前者无论怎样换基都仍是 $I_2$。

引用：`def.similarity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
