# Lie 括号　`def.lie-bracket`
向量场的 Lie 括号
layer 28 · 定义 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=def.lie-bracket)　·　[节点索引](../index.md)

设 $X, Y \in \mathfrak{X}(M)$。**Lie 括号** $[X,Y]$ 是作用在光滑函数上的算子

$$[X,Y]f := X(Yf) - Y(Xf),\qquad f \in C^{\infty}(M).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.vector-field`](../nodes/def.vector-field.md) 向量场：用到了定义 向量场　[proofs/dep.mf-vf-bracket.md](../proofs/dep.mf-vf-bracket.md)
- [`ex-sl2-commutator`](../nodes/ex-sl2-commutator.md) sl₂ 的交换子：dep.sl2-bracket　[proofs/dep.sl2-bracket.md](../proofs/dep.sl2-bracket.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.lie-bracket.2.md)

refs: Tu, An Introduction to Manifolds, 2nd ed., Ch. 3 §14

## 说明
坐标公式和 Leibniz 律见 `prop.lie-bracket-coordinate`，Jacobi 恒等式见 `prop.vector-fields-lie-algebra`。

引用：`def.lie-bracket`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
