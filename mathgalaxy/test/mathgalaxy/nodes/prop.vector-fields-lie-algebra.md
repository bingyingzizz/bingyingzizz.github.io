# 光滑向量场的 Lie 代数　`prop.vector-fields-lie-algebra`
向量场在 Lie 括号下构成实 Lie 代数
layer 40 · 命题 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=prop.vector-fields-lie-algebra)　·　[节点索引](../index.md)

设 $M$ 是光滑流形。全体光滑向量场 $\mathfrak X(M)$ 配以括号 $[X,Y]f=X(Yf)-Y(Xf)$，构成实 Lie 代数。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.left-invariant-fields`](../nodes/prop.left-invariant-fields.md) 左不变场的求值与括号

- …另有出边，续页见 [第 4 页](./prop.vector-fields-lie-algebra.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.vector-fields-lie-algebra.2.md)

refs: P. Etingof, 18.745: Lie Groups and Lie Algebras, I, 第 7.3 节, The Lie algebra of vector fields

## 说明
这里用的是实数上的双线性。一般不能把标量换成任意光滑函数，因为 $[X,fY]=f[X,Y]+(Xf)Y$。例如在实直线上取 $X=Y=\partial_x$，则 $[X,xY]=Y$，而 $x[X,Y]=0$。

引用：`prop.vector-fields-lie-algebra`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
