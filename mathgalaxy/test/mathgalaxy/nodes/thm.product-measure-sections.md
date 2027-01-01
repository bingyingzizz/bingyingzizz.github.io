# 乘积测度由截口给出　`thm.product-measure-sections`
$\mu \times \nu(E) = \int \nu(E_{x}) d\mu(x) = \int \mu(E^{y}) d\nu(y)$
layer 34 · 定理 · 乘积测度与 Fubini · 实变函数+数学分析
[在星图里打开](../#n=thm.product-measure-sections)　·　[节点索引](../index.md)

一般结论 · [Tonelli 定理](./thm.tonelli.md)
所属主题 · [乘积测度](./def.product-measure.md)

设 $(X, \mathcal{M}, \mu )$、$(Y, \mathcal{N}, \nu )$ 都是 **$\sigma$有限**的，$E \in \mathcal{M} \otimes  \mathcal{N}$。则

- $x \mapsto \nu(E_x)$ 在 $X$ 上可测；
- $y \mapsto \mu(E^y)$ 在 $Y$ 上可测；

并且

$$\mu \times \nu(E) = \int_X \nu(E_x) d\mu(x) = \int_Y \mu(E^y) d\nu(y)$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.product-measure-sections.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.product-measure-sections.5.md)

refs: Folland, Real Analysis, §2.5；R. Weikard, Real Analysis, MA 645/646 (2024), §3.2.1–3.2.2

> 说明见 `notes/thm.product-measure-sections.md`

引用：`thm.product-measure-sections`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
