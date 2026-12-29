# 诱导范数与距离　`def.induced-norm`
由内积诱导的范数与距离
layer 22 · 定义 · 内积空间与正交性 · 抽象代数+数学分析
[在星图里打开](../#n=def.induced-norm)　·　[节点索引](../index.md)

特例 · [Frobenius 范数](./def.frobenius-norm.md)

设 $(V, \langle \cdot, \cdot \rangle)$ 是内积空间。定义

$$\|v\| := \sqrt{\langle v, v \rangle}, \qquad d(u, v) := \|u - v\|,$$

分别称为由内积**诱导的范数**和**诱导的距离**。

## 为什么成立（入边，证明在 proofs/）
- [`def.inner-product`](../nodes/def.inner-product.md) 内积：用到了定义 内积　[proofs/dep.innerproduct-inducednorm.md](../proofs/dep.innerproduct-inducednorm.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.induced-norm.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.7；Horn–Johnson, Matrix Analysis, 2nd ed., Ch. 5；Hoffman–Kunze, Linear Algebra, Ch. 8

- …另有入边，续页见 [第 2 页](./def.induced-norm.2.md)

## 说明
这些公式给出范数与距离的证明见 `prop.inner-induced-metric`。

引用：`def.induced-norm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
