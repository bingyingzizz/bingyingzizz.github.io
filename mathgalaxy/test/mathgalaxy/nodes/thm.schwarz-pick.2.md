# Schwarz–Pick 定理　`thm.schwarz-pick`　·　续页（第 2 页）
[在星图里打开](../#n=thm.schwarz-pick)　·　第 1 页 [nodes/thm.schwarz-pick.md](./thm.schwarz-pick.md)

## 陈述（续）
把「圆盘到圆盘」的全纯映射用分式线性变换把两个点各自挪到原点之后，Schwarz 引理就成了一条不含原点的、对任意基准点都成立的估计。

设 $f: \mathbb{D} \to \mathbb{D}$ 全纯，$z_0 \in \mathbb{D}$。则对一切 $z \in \mathbb{D}$，

$$\left| \frac{f(z) - f(z_0)}{1 - \overline{f(z_0)}\, f(z)} \right| \le \left| \frac{z - z_0}{1 - \overline{z_0}\, z} \right|,$$

微分形式（双曲度量的压缩性）：

$$\frac{|f'(z_0)|}{1 - |f(z_0)|^2} \le \frac{1}{1 - |z_0|^2}.$$

任一不等式的等号（对某个 $z \ne z_0$，或对导数）成立当且仅当 $f$ 是 $\mathbb{D}$ 的分式线性自同构。

> 续见 [nodes/thm.schwarz-pick.3.md](./thm.schwarz-pick.3.md)
