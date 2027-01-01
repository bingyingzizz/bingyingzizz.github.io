# Tonelli 定理　`thm.tonelli`
Tonelli 定理：非负可测函数的积分换序
layer 35 · 定理 · 乘积测度与 Fubini · 实变函数+数学分析
[在星图里打开](../#n=thm.tonelli)　·　[节点索引](../index.md)

特例 · [乘积测度由截口给出](./thm.product-measure-sections.md)

设 $(X,\mathcal M,\mu)$、$(Y,\mathcal N,\nu)$ 为 $\sigma$ 有限测度空间，$m=\mu\times\nu$。设 $f$ 在 $\mathcal M\otimes\mathcal N$ 上可测，记

$$G(x)=\int_Y f_x\,d\nu,\qquad H(y)=\int_X f^y\,d\mu.$$

若 $f\in L^+(X\times Y)$，则 $G,H$ 处处有定义，分别属于 $L^+(X),L^+(Y)$，且

$$\int f\,dm=\int_X G\,d\mu=\int_Y H\,d\nu.$$

三个积分允许同时为 $+\infty$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.tonelli.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.tonelli.5.md)

refs: R. Weikard, Real Analysis, MA 645/646 (2024), §3.2.4(1), pp. 23–24（原文假设因子完备，此处在未完备化的积可测空间上直接证明）

> 说明见 `notes/thm.tonelli.md`

引用：`thm.tonelli`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
