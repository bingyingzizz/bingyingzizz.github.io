# 余子式与代数余子式　`def.matrix-cofactor`
余子式与代数余子式
layer 11 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.matrix-cofactor)　·　[节点索引](../index.md)

设 $K$ 是含幺交换环，$A\in M_n(K)$，$n\ge1$，且 $1\le i,j\le n$。删去第 $i$ 行和第 $j$ 列、其余指标顺序不变得到子矩阵 $A_{ij}$。它的行列式称为**余子式** $M_{ij}$；乘上位置符号得到**代数余子式** $C_{ij}$：

$$M_{ij}=\det A_{ij},\qquad C_{ij}=(-1)^{i+j}M_{ij}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.matrix-cofactor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.matrix-cofactor.3.md)

refs: D. Margalit and J. Rabinoff, Interactive Linear Algebra, online edition, §4.2.1, Definition, https://textbooks.math.gatech.edu/ila/determinants-cofactors.html（实矩阵，本文的余子式取其所删行列后矩阵的行列式）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §5.4, pp. 158–159（按列展开所用的余子式定义；空式约定单列）

> 说明见 `notes/def.matrix-cofactor.md`

引用：`def.matrix-cofactor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
