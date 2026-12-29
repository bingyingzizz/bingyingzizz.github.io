# Laplace–Beltrami 算子　`def.laplace-beltrami`
函数上的 Laplace–Beltrami 算子
layer 33 · 定义 · 微分形式、积分与 de Rham · 微分几何
[在星图里打开](../#n=def.laplace-beltrami)　·　[节点索引](../index.md)

设 $(M,g)$ 是可带边的黎曼流形。对光滑实函数 $f$，先取黎曼梯度，再取散度，定义函数上的 **Laplace–Beltrami 算子**
$$\Delta_g f=\operatorname{div}_g(\nabla_g f).$$
散度无需全局定向，故此定义在不可定向黎曼流形上也成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.laplace-beltrami.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.laplace-beltrami.3.md)

refs: John M. Lee, Introduction to Smooth Manifolds, 2nd ed., Problem 16-13, p. 436（符号相反）

## 说明
这里采用欧氏空间中 $\Delta f=\sum_i\partial_i^2f$ 的符号约定。Lee 的习题 16-13 采用相反符号。Hodge–de Rham Laplace 算子限制到函数上等于 $-\Delta_g$，见 `prop.hodge-laplacian-functions`。

引用：`def.laplace-beltrami`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
