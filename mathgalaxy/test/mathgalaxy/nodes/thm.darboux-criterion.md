# Darboux 判据　`thm.darboux-criterion`
定理（Darboux 判据）：可积 $\iff \inf_P U = \sup_P L$
layer 23 · 定理 · Riemann 积分 · 数学分析
[在星图里打开](../#n=thm.darboux-criterion)　·　[节点索引](../index.md)

设 $a<b$，$f$ 在 $[a, b]$ 上有界。则 $f$ Riemann 可积，当且仅当

$$\inf_{P} U(f, P) = \sup_{P} L(f, P)$$

而且此时这个公共值就是 $\int_a^b f$。

## 为什么成立（入边，证明在 proofs/）
- [`def.riemann-integrable`](../nodes/def.riemann-integrable.md) Riemann 可积 + [`def.darboux-sum`](../nodes/def.darboux-sum.md) 上和与下和 + [`prop.darboux-refinement`](../nodes/prop.darboux-refinement.md) Darboux 和的夹逼与加细单调性：可积的定义 $\implies$ Darboux 判据　[proofs/imp.darboux-criterion.md](../proofs/imp.darboux-criterion.md)

- …另有入边，续页见 [第 2 页](./thm.darboux-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.darboux-criterion.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 6

> 说明见 `notes/thm.darboux-criterion.md`

引用：`thm.darboux-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
