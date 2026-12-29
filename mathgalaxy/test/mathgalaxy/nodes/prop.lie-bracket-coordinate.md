# Lie 括号的坐标公式　`prop.lie-bracket-coordinate`
向量场括号的坐标公式与 Leibniz 律
layer 39 · 命题 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=prop.lie-bracket-coordinate)　·　[节点索引](../index.md)

设 $X,Y$ 是光滑向量场。则 $[X,Y]$ 仍是光滑向量场，在局部坐标中有

$$[X,Y] = \sum_{i=1}^{n}\Bigl(\sum_{j=1}^{n}\bigl(X^{j}\partial_{j}Y^{i} - Y^{j}\partial_{j}X^{i}\bigr)\Bigr)\frac{\partial}{\partial x^{i}} .$$

对光滑函数 $f,g$ 有

$[X, fY] = (Xf)\,Y + f\,[X,Y]$，并且 $[fX, gY] = fg\,[X,Y] + f(Xg)\,Y - g(Yf)\,X$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.related-vector-fields`](../nodes/prop.related-vector-fields.md) 相关向量场的括号

- …另有出边，续页见 [第 4 页](./prop.lie-bracket-coordinate.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.lie-bracket-coordinate.2.md)

refs: Tu, An Introduction to Manifolds, 2nd ed., Ch. 3 §14

引用：`prop.lie-bracket-coordinate`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
