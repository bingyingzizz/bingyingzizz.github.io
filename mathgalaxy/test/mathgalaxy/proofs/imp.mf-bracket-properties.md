# 由乘积法则得到导子，再展开交换子并消去混合二阶导数
`imp.mf-bracket-properties` · 推出 · strong 边 · 根 `../`

`def.lie-bracket` Lie 括号 + `def.vector-field` 向量场 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.mixed-partials` 混合偏导相等 → `prop.lie-bracket-coordinate` Lie 括号的坐标公式

**括号是向量场。** 对 $f,g\in C^\infty(M)$ 连用两次乘积法则，得
$$X(Y(fg))=X(f\,Yg+g\,Yf)=f\,X(Yg)+(Xf)(Yg)+g\,X(Yf)+(Xg)(Yf).$$
交换 $X,Y$ 后相减，两个一阶导数之积的项相消，所以
$$[X,Y](fg)=f\,[X,Y]g+g\,[X,Y]f.$$
算子 $[X,Y]$ 又是实线性的，并把光滑函数送到光滑函数，因而是 $C^\infty(M)$ 的导子。由 `prop.vector-field-derivation`，它来自唯一的光滑向量场，这个向量场仍记作 $[X,Y]$。

**坐标公式。** 在卡里，$X = \sum_{j}X^{j}\partial_{j}$、$Y = \sum_{i}Y^{i}\partial_{i}$，于是

> 续见 proofs/imp.mf-bracket-properties.2.md
