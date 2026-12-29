# Taylor 公式（积分余项）　`thm.taylor-integral-remainder`
Taylor 公式的积分余项形式
layer 33 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.taylor-integral-remainder)　·　[节点索引](../index.md)

设 $a<b$，$n\ge0$ 为整数，实值函数 $f\in C^{n+1}([a,b])$，端点取单侧导数。则对任意 $x_0,x\in[a,b]$，

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}\,(x-x_0)^{k}+\frac1{n!}\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

当 $x<x_0$ 时，积分按 $\int_{x_0}^{x}=-\int_{x}^{x_0}$ 理解。右边最后一项叫**积分余项**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.taylor-integral-remainder.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 7 页](./thm.taylor-integral-remainder.7.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed. (2013), Appendix C, Theorem C.15, pp. 648–649（开集上的多元积分余项版本，取一维并作仿射换元。闭区间端点的情形由本条证明）

> 说明见 `notes/thm.taylor-integral-remainder.md`

引用：`thm.taylor-integral-remainder`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
