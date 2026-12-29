# 单调收敛定理　`thm.mct`
单调收敛定理
layer 29 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.mct)　·　[节点索引](../index.md)

一般结论 · [单调收敛定理（几乎处处版本）](./cor.mct-ae.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^+$ 是**逐点递增**序列：

$$f_1 \le f_2 \le \cdots, \quad  f_n \uparrow  f$$

则积分与极限可以交换：

$$\int f = \lim_{n\to\infty} \int f_n$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.mct.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.mct.4.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.10, p. 3；Folland, Real Analysis, Theorem 2.14

外部：Wikipedia https://en.wikipedia.org/wiki/Monotone_convergence_theorem

## 说明
这里不要求一致收敛，积分也可以为正无穷。即使对 Riemann 积分，一致收敛也只是交换极限的一种充分条件。例如 $x^n$ 在 $[0,1]$ 上不一致收敛，但积分 $1/(n+1)$ 趋于逐点极限函数的积分零。

引用：`thm.mct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
