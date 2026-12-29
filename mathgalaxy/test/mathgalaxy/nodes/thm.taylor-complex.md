# 全纯函数的 Taylor 展开　`thm.taylor-complex`
全纯函数可展成 Taylor 级数
layer 42 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.taylor-complex)　·　[节点索引](../index.md)

全纯函数在每个包含于定义域的圆盘上具有 Taylor 展开。

设 $f$ 在圆盘 $B(a, R)$ 上全纯。则对 $z \in B(a, R)$，

$$f(z) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}\,(z - a)^n,$$

且右端在 $B(a, R)$ 的任意紧子集上**一致收敛**。于是 $f$ 在 $B(a, R)$ 内**解析**（等于某个幂级数之和）。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.sphere-automorphisms`](../nodes/thm.sphere-automorphisms.md) Riemann 球面的全纯自同构

- …另有出边，续页见 [第 4 页](./thm.taylor-complex.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.taylor-complex.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§11.1；Ahlfors, Complex Analysis, Ch. 5 · Series and Product Developments

> 说明见 `notes/thm.taylor-complex.md`

引用：`thm.taylor-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
