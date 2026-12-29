# L^p 与 L^r 的交包含于 L^q　`prop.lp-inter-lr-in-lq`
命题（插值）：$L^p \cap L^r \subseteq L^q$
layer 38 · 命题 · L^p 空间 · 实变函数+数学分析
[在星图里打开](../#n=prop.lp-inter-lr-in-lq)　·　[节点索引](../index.md)

所属主题 · [L^p 空间与（拟）范数](./def.lp-norm.md)

设 $(X,\mathcal M,\mu)$ 是测度空间，$0 < p < q < r \le \infty$。以下各空间均取该测度空间。若 $f \in L^p \cap L^r$，则 $f \in L^q$，且

$$\|f\|_q \le \|f\|_p^{\lambda} \, \|f\|_r^{1-\lambda}$$

其中 $\lambda \in (0,1)$ 由下式确定：

$$\frac{1}{q} = \frac{\lambda}{p} + \frac{1-\lambda}{r} \qquad \iff \qquad \lambda = \frac{\,q^{-1} - r^{-1}\,}{p^{-1} - r^{-1}}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.lp-inter-lr-in-lq.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.lp-inter-lr-in-lq.4.md)

refs: Folland, Real Analysis, 2nd ed., §6.1, Proposition 6.10, p. 185

## 说明
这是按指数倒数的对数凸估计。即使 $p<1$，分解后实际用到的 Hölder 指数仍大于一。

引用：`prop.lp-inter-lr-in-lq`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
