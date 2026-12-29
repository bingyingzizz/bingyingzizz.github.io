# 单调函数几乎处处可导　`thm.monotone-differentiable`
单调函数几乎处处可导，且不连续点可数
layer 40 · 定理 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=thm.monotone-differentiable)　·　[节点索引](../index.md)

设 $F : \mathbb{R} \to \mathbb{R}$ 递增，$G(x) := F(x+)$（右极限）。则

**(a)** $F$ 的不连续点至多可数；

**(b)** $F$ 与 $G$ 都 **a.e. 可导**，且

$$F' = G'\quad  \text{a.e.}$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.bv-regularity`](../nodes/prop.bv-regularity.md) 有界变差函数的正则性

- …另有出边，续页见 [第 4 页](./thm.monotone-differentiable.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.monotone-differentiable.2.md)

refs: Folland, Real Analysis, Theorem 3.23

## 说明
单调函数的跳跃点至多可数。右连续化保留几乎处处的导数，但两函数几乎处处相等本身不足以推出这一点；还要利用单调性夹住差商。

引用：`thm.monotone-differentiable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
