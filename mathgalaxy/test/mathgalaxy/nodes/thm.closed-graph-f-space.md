# F 空间闭图像定理　`thm.closed-graph-f-space`
F 空间之间的连续性与闭图像等价
layer 28 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.closed-graph-f-space)　·　[节点索引](../index.md)

特例 · [闭图像定理](./thm.closed-graph.md)

设 $X,Y$ 是同一标量域上的 F 空间，$T:X\to Y$ 为线性映射。则 $T$ 连续当且仅当它的图像
$G(T)=\{(x,Tx):x\in X\}$
在 $X\times Y$ 的积拓扑中为闭集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.closed-graph-f-space.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed. (1991), Theorem 2.15 and Remark, pp. 50–51; https://cs.mcgill.ca/~akroit/math/analysis/Rudin%20Functional%20Analysis.pdf

## 说明
两边的完备平移不变距离都用于图像的完备性及对第一坐标投影应用开映射定理。第二坐标投影只读出值，无须是双射。Fréchet 空间情形不额外使用局部凸性。赋范的 Banach 版本还给出算子范数估计，见 `thm.closed-graph`。

引用：`thm.closed-graph-f-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
