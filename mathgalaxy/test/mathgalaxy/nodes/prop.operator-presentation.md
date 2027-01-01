# 算子模的表示矩阵与不变因子　`prop.operator-presentation`
算子模的表示矩阵与不变因子
layer 30 · 命题 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=prop.operator-presentation)　·　[节点索引](../index.md)

设 $K$ 为域，$A\in M_n(K)$，令 $R=K[x]$，在 $V_A=K^n$ 上规定 $xv=Av$。若 $d_1\mid\cdots\mid d_s$ 是 $xI-A$ 的非常数首一不变因子，则有 $R$ 模同构
$$V_A\cong R^n/(xI-A)R^n\cong\bigoplus_{i=1}^s R/(d_i).$$
这串多项式也正是由算子模 $V_A$ 的同构类唯一确定的首一不变因子。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.operator-presentation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.operator-presentation.5.md)

refs: D. S. Dummit and R. M. Foote, Abstract Algebra, 3rd ed., §12.1, Theorem 9, pp. 466–467（模不变因子的唯一性）；§12.2, Theorem 21, p. 479（表示矩阵的 Smith 形，原书将证明留作习题，此处用向量多项式消元证明商模同构）

引用：`prop.operator-presentation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
