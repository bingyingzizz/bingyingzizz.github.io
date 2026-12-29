# 行阶梯形　`def.row-echelon-form`
行阶梯形：消元法化出的标准形状
layer 9 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.row-echelon-form)　·　[节点索引](../index.md)

特例 · [行简化阶梯形](./def.reduced-row-echelon-form.md)

设 $K$ 是域，$R \in M_{m \times n}(K)$。若

- 所有零行都排在非零行之下；
- 称非零行的首个非零元为**主元**。从第二个非零行起，每行主元都严格位于上一行主元的右侧，

则称 $R$ 为**行阶梯形**（row echelon form）。含主元的列称为主元列。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.row-echelon-form.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.row-echelon-form.3.md)

refs: D. Margalit and J. Rabinoff, Interactive Linear Algebra, §1.2, pp. 16–17（实矩阵的阶梯形与行简化阶梯形）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §1.3, p. 9；§1.4, pp. 11–12（行简化阶梯形，普通行阶梯形放宽主元条件）

> 说明见 `notes/def.row-echelon-form.md`

引用：`def.row-echelon-form`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
