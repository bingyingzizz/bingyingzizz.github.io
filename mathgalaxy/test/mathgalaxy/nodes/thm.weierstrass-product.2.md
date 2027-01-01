# Weierstrass 乘积定理　`thm.weierstrass-product`　·　续页（第 2 页）
[在星图里打开](../#n=thm.weierstrass-product)　·　第 1 页 [nodes/thm.weierstrass-product.md](./thm.weierstrass-product.md)

## 陈述（续）
指定原点的非负整数重数 $m$，另以 $a_n$ 按重数列出非零零点，允许有限列和空列。若序列无限，要求 $|a_n|\to\infty$。则存在整函数 $f$ 使它的零点和重数**恰好**如上所指定，且可以写成

$$f(z) = z^{m} e^{g(z)} \prod_n E_{p_{n}}\left(\frac{z}{a_{n}}\right),$$

其中 $g$ 为任意整函数，空乘积为 $1$，$p_{n}$ 为非负整数。一种足够的选取条件是对每个 $R>0$ 有 $\sum_n (R/|a_n|)^{p_n+1}<\infty$；由 `lem.canonical-product`，乘积内闭一致收敛且恰有指定的非零零点及其重数。

固定这样的因子次数后，具有指定零点和重数的全部整函数都由上式给出。

> 续见 [nodes/thm.weierstrass-product.3.md](./thm.weierstrass-product.3.md)
