# Minkowski 不等式　`thm.minkowski`
Minkowski 不等式（$L^p$ 的三角不等式）
layer 38 · 定理 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=thm.minkowski)　·　[节点索引](../index.md)

设 $(X,\mathcal M,\mu)$ 是测度空间，$1\le p<\infty$。对 $f,g\in L^p$ 有

$$\|f+g\|_p\le\|f\|_p+\|g\|_p.$$

因此 $\|\cdot\|_p$ 是 $L^p$ 上的范数。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.lp-banach`](../nodes/thm.lp-banach.md) L^p 的完备性
- ⇒ [`prop.trigonometric-polynomial-l2-density`](../nodes/prop.trigonometric-polynomial-l2-density.md) 三角多项式对圆周上 Riemann 可积函数的均方逼近

- …另有出边，续页见 [第 4 页](./thm.minkowski.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.minkowski.2.md)

refs: J. K. Hunter, Lecture Notes on Measure Theory, §7.2, Theorem 7.5, p. 80

## 说明
这是 $L^p$ 范数的三角不等式。用 Hölder 不等式估计时，需先知道 $f+g$ 的 $p$ 次幂可积，才能约去非零的范数因子。

引用：`thm.minkowski`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
