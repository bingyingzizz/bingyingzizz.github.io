# L¹ 的逐项积分　`thm.termwise-L1`
$\sum\int|f_{j}| < \infty \implies \sum f_{j}$ 几乎处处收敛且可逐项积分
layer 34 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.termwise-L1)　·　[节点索引](../index.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_j\} \subseteq L^1$ 满足

$$\sum_{j=1}^{\infty} \int |f_j| d\mu < \infty$$

则 $\sum_j f_j$ 几乎处处收敛到一个 $L^1$ 中的函数，且在相同的满测集上绝对收敛。此外 $\sum_j|\int f_j|<\infty$，且可以逐项积分：

$$\int \sum_{j=1}^{\infty} f_j = \sum_{j=1}^{\infty} \int f_j$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.termwise-L1.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.termwise-L1.4.md)

refs: Folland, Real Analysis, Theorem 2.25

## 说明
绝对值积分之和有限时，绝对值级数给出可积的控制函数，允许逐项积分。非负级数的逐项积分则允许积分总和为正无穷。

引用：`thm.termwise-L1`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
