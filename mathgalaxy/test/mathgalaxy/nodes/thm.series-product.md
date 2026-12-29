# Cauchy 乘积　`thm.series-product`
绝对收敛级数的 Cauchy 乘积
layer 31 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.series-product)　·　[节点索引](../index.md)

设 $(a_n)_{n\ge0}$ 与 $(b_n)_{n\ge0}$ 同为实数列或同为复数列，且 $\sum a_n$ 与 $\sum b_n$ 都**绝对收敛**。令

$$c_n := \sum_{k=0}^{n} a_k b_{n-k}$$

为 Cauchy 乘积的系数。则 $\sum c_n$ 绝对收敛，且

$$\sum_{n=0}^{\infty} c_n = \Bigl( \sum_{n=0}^{\infty} a_n \Bigr)\Bigl( \sum_{n=0}^{\infty} b_n \Bigr)$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.exp-properties`](../nodes/prop.exp-properties.md) 指数函数的加法公式与复导数

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.series-product.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.6.3, 2.6.5 (real case)

> 说明见 `notes/thm.series-product.md`

引用：`thm.series-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
