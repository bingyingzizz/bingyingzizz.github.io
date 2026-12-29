# Lagrange 中值定理　`thm.mvt`
Lagrange 中值定理
layer 30 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.mvt)　·　[节点索引](../index.md)

一般结论 · [Cauchy 中值定理](./thm.cauchy-mvt.md)
特例 · [Rolle 中值定理](./thm.rolle.md)

设 $a < b$，实值函数 $f$ 在 $[a, b]$ 上连续、在 $(a, b)$ 内可导。则存在 $\xi \in (a, b)$ 使

$$f(b) - f(a) = f'(\xi)\,(b - a)$$

等价地 $f'(\xi) = \dfrac{f(b) - f(a)}{b - a}$：**平均变化率必在某点被瞬时变化率取到**。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.differentiate-under-integral`](../nodes/thm.differentiate-under-integral.md) 交换极限/导数与积分

- …另有出边，续页见 [第 4 页](./thm.mvt.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.mvt.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, Theorem 4.2.4, pp. 164–165（减去仿射函数后应用 Rolle 定理）；M. Spivak, Calculus, 4th ed., Ch. 11, Theorem 4

> 说明见 `notes/thm.mvt.md`

引用：`thm.mvt`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
