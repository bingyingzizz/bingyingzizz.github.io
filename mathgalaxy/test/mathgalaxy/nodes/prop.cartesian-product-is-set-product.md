# 笛卡尔积是集合范畴的积　`prop.cartesian-product-is-set-product`
$\mathbf{Set}$ 中的积就是笛卡尔积
layer 17 · 命题 · 图与极限 · 范畴论+set
[在星图里打开](../#n=prop.cartesian-product-is-set-product)　·　[节点索引](../index.md)

一般结论 · [Set、Top、Ab 的完备性](./prop.set-top-ab-complete.md)

在 $\mathbf{Set}$ 中，**范畴论积就是笛卡尔积**：积对象是 $X\times Y$，两条投影 $\pi_1,\pi_2$ 是两个分量映射。
对任意集合 $Z$ 与函数 $f:Z\to X$、$g:Z\to Y$，配对映射 $\langle f,g\rangle:Z\to X\times Y$（$z\mapsto(f(z),g(z))$）是唯一使 $\pi_1\circ\langle f,g\rangle=f$、$\pi_2\circ\langle f,g\rangle=g$ 的映射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.cartesian-product-is-set-product.2.md)

refs: Mac Lane, Categories for the Working Mathematician, Ch. I, III；B. Le Stum, An introduction to condensed mathematics (2025), Definition 1.3.6 and Example 1, p. 22

> 说明见 `notes/prop.cartesian-product-is-set-product.md`

引用：`prop.cartesian-product-is-set-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
