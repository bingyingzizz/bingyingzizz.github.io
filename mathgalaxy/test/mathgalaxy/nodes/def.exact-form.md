# 恰当形式　`def.exact-form`
恰当形式：某个形式的微分
layer 32 · 定义 · 微分形式、积分与 de Rham · 微分几何
[在星图里打开](../#n=def.exact-form)　·　[节点索引](../index.md)

设 $M$ 是光滑流形，$\omega \in \Omega^{k}(M)$（$k \ge 1$）。称 $\omega$ 是**恰当形式**（exact form），若存在 $(k-1)$ 次形式 $\eta$ 使

$$\omega = d\eta .$$

记全体 $k$ 次恰当形式为 $B^{k}(M) := \operatorname{im}\bigl(d : \Omega^{k-1}(M) \to \Omega^{k}(M)\bigr)$。$\eta$ 叫 $\omega$ 的**原形式**（primitive）。
约定 $\Omega^{-1}(M)=0$，于是 $B^0(M)=0$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.cartan-formula`](../nodes/thm.cartan-formula.md) Cartan 公式

- …另有出边，续页见 [第 3 页](./def.exact-form.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.exact-form.2.md)

refs: Tu, An Introduction to Manifolds, 2nd ed., §§4.5, 24.1；Bott–Tu, Differential Forms in Algebraic Topology

> 说明见 `notes/def.exact-form.md`

引用：`def.exact-form`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
