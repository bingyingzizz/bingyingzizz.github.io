# Hilbert 空间一致凸　`thm.hilbert-uniformly-convex`
Hilbert 空间一致凸（平行四边形律）
layer 25 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.hilbert-uniformly-convex)　·　[节点索引](../index.md)

设 $H$ 是 Hilbert 空间。则 $H$ **一致凸**：对每个 $\varepsilon \in (0, 2]$，取

$$\delta = 1 - \sqrt{1 - \varepsilon^{2}/4} > 0 ,$$

则当 $\|x\| = \|y\| = 1$、$\|x - y\| \ge \varepsilon$ 时，$\left\|\frac{x + y}{2}\right\| \le 1 - \delta$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.hilbert-uniformly-convex.2.md)

refs: Conway, A Course in Functional Analysis · Hilbert 空间与正交基；R. K. Srivastava, MA543 Functional Analysis Lecture Notes (2026-07-07), Proposition 8.4, PDF p. 118（平行四边形恒等式；本文定量一致凸结论直接由该式推出）, https://www.iitg.ac.in/rksri/MA543%20Functinal%20Analysis%20lecture%20notes%202020.pdf

## 说明
同一个 $\delta$ 适用于所有 Hilbert 空间，和维数无关。单位闭球中两点距离为 $2$ 时，中点就是原点。

引用：`thm.hilbert-uniformly-convex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
