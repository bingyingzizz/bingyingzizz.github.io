# 圆盘上的 Dirichlet 问题　`thm.dirichlet-disk`
圆盘上 Dirichlet 问题的存在唯一性
layer 47 · 定理 · 调和函数 · 复变函数
[在星图里打开](../#n=thm.dirichlet-disk)　·　[节点索引](../index.md)

区域是圆盘时，Dirichlet 问题对任意连续边值都恰有一个解，它是边值关于 Poisson 核的加权平均。

设 $r > 0$，$b$ 是圆周 $|\zeta| = r$ 上的连续实值函数。则闭圆盘 $|z| \le r$ 上存在唯一的连续实值函数 $h$，它在开圆盘 $|z| < r$ 内调和，在圆周上等于 $b$。当 $|z| < r$ 时，

$$h(z) = \frac{1}{2\pi}\int_0^{2\pi} \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}\, b(r e^{i\theta})\,\mathrm{d}\theta.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.dirichlet-disk.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.dirichlet-disk.5.md)

refs: Ahlfors, Complex Analysis, 3rd ed. (1979), Ch. 4 §6.4, Theorem 23, pp. 169–170（连续边值的存在性；唯一性用 §6.2 的极值原理，p. 166）

> 说明见 `notes/thm.dirichlet-disk.md`

引用：`thm.dirichlet-disk`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
