# Hessian 矩阵　`def.hessian`
Hessian 矩阵
layer 25 · 定义 · 多元微分 · 数学分析
[在星图里打开](../#n=def.hessian)　·　[节点索引](../index.md)

相关性质与结果 · [Hessian 的坐标变换](./prop.hessian-coordinate-change.md)

设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}$ 在 $a$ 的二阶偏导都存在。**Hessian 矩阵**是

$$H_f(a) := \Bigl( \frac{\partial^{2} f}{\partial x_i \,\partial x_j}(a) \Bigr)_{1 \le i, j \le n} \in M_n(\mathbb{R})$$

它给出双线性型 $(h,k)\mapsto h^{\mathsf T}H_f(a)k$。对称性的充分条件见 `thm.mixed-partials`。

## 为什么成立（入边，证明在 proofs/）
- [`def.matrix`](../nodes/def.matrix.md) 矩阵：用到了定义 矩阵　[proofs/dep.mv-matrix-in-hessian.md](../proofs/dep.mv-matrix-in-hessian.md)

- …另有入边，续页见 [第 2 页](./def.hessian.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.hessian.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 9；Milnor, Morse Theory, §2

> 说明见 `notes/def.hessian.md`

引用：`def.hessian`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
