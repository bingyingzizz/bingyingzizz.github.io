# Stokes 定理　`thm.stokes`
Stokes 定理
layer 37 · 定理 · 内蕴几何 · 微分几何
[在星图里打开](../#n=thm.stokes)　·　[节点索引](../index.md)

设 $M$ 是定向 $n$ 维光滑带边流形，$n\ge1$，$i:\partial M\hookrightarrow M$ 为含入。若 $\omega$ 是光滑到边界的紧支 $(n-1)$-形式，则
$$\int_M\mathrm d\omega=\int_{\partial M}i^*\omega.$$
边界取外向向量在前的诱导定向，允许边界为空。

在紧致 $M$ 上，更一般地可取在 $M$ 上连续、在内部为 $C^1$ 且 $\mathrm d\omega$ 在内部绝对可积的形式。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.stokes.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.stokes.5.md)

refs: Tu, An Introduction to Manifolds, 2nd ed., Theorem 23.12

## 说明
在正向区间 $[0,1]$ 上，$\omega=f$ 是零次形式，$\mathrm d\omega=f'(x)\,\mathrm dx$，故 $\int_0^1f'(x)\,\mathrm dx=f(1)-f(0)$。紧致流形上紧支条件自动满足。

引用：`thm.stokes`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
