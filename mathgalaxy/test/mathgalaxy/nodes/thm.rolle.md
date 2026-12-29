# Rolle 中值定理　`thm.rolle`
Rolle 中值定理（Rolle's Theorem）
layer 29 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.rolle)　·　[节点索引](../index.md)

一般结论 · [Lagrange 中值定理](./thm.mvt.md)

设 $a < b$，实值函数 $f$ 在闭区间 $[a, b]$ 上连续、在开区间 $(a, b)$ 内可导，且 $f(a) = f(b)$。则存在 $\xi \in (a, b)$ 使

$$f'(\xi) = 0$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.mvt`](../nodes/thm.mvt.md) Lagrange 中值定理
- ⇒ [`thm.cauchy-mvt`](../nodes/thm.cauchy-mvt.md) Cauchy 中值定理

- …另有出边，续页见 [第 4 页](./thm.rolle.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.rolle.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, Theorem 4.2.3, pp. 163–164

## 说明
紧性与连续性保证最值存在。若函数非常值且端点等高，则至少一个最值只能在内点取得。可导性用于此后应用 Fermat 引理。若端点值不同，$f(x)=x$ 表明导数可以处处非零。

引用：`thm.rolle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
