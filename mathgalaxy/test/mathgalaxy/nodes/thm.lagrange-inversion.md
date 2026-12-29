# Lagrange 反演公式　`thm.lagrange-inversion`
Lagrange 反演：由 $w = x\varphi(w)$ 反解系数
layer 18 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.lagrange-inversion)　·　[节点索引](../index.md)

设 $R$ 是交换环，$\varphi(t) = \sum_{n \ge 0} \varphi_n t^n\in R[[t]]$。则方程
$$w = x\,\varphi(w)$$
有唯一解 $w(x) = \sum_{n \ge 1} w_n x^n\in xR[[x]]$，且对任意 $H\in R[[t]]$ 与 $n \ge 1$，
$$n\,[x^n]\,H(w(x)) = [t^{n-1}]\,H'(t)\,\varphi(t)^n .$$
若 $n$ 在 $R$ 中可逆（例如 $R$ 是 $\mathbb{Q}$-代数），便得反演公式
$$[x^n]\,H(w(x)) = \frac{1}{n}\,[t^{n-1}]\,H'(t)\,\varphi(t)^n ,\qquad [x^n]\,w(x) = \frac{1}{n}\,[t^{n-1}]\,\varphi(t)^n .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.lagrange-inversion.2.md)

refs: Ira M. Gessel, Lagrange Inversion, arXiv:1609.05988v1, §1, p. 1, Theorem 2.1.1 (2.1.1), p. 2 and §4.1, pp. 22–23（原文在含有理数的整环上论证。这里将不除以整数的恒等式按系数特化到一般交换环）

> 说明见 `notes/thm.lagrange-inversion.md`

引用：`thm.lagrange-inversion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
