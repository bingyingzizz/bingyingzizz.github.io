# 微分形式　`def.form-on-manifold`　·　续页（第 3 页）
[在星图里打开](../#n=def.form-on-manifold)　·　第 1 页 [nodes/def.form-on-manifold.md](./def.form-on-manifold.md)　·　上一页 [nodes/def.form-on-manifold.2.md](./def.form-on-manifold.2.md)

## 陈述（续）
**光滑性等价于坐标系数光滑**：在 $(U,x)$ 上 $\omega$ 唯一地写成
$$\omega\big|_{U} = \sum_{I}a_{I}\,\mathrm{d}x^{I},\qquad \mathrm{d}x^{I} := \mathrm{d}x^{i_{1}}\wedge\cdots\wedge\mathrm{d}x^{i_{k}},$$
其中 $I$ 跑遍所有 $i_{1}<\cdots<i_{k}$，系数由 $a_{I} := \omega\bigl(\partial_{i_{1}},\ldots,\partial_{i_{k}}\bigr)$ 给出。
而两张图卡重叠处的两组系数由 Jacobi 矩阵的 $k$ 阶子式互相换算 —— 子式光滑，所以「系数光滑」与选哪张图卡无关。这一步是整条定义能不能成立的关键：**它把局部算式焊成了整体对象**。

**约定**：$\Omega^{0}(M) := C^{\infty}(M)$；$\Omega^{1}(M)$ 就是 1-形式；$k > n$ 时 $\Omega^{k}(M) = 0$（$n$ 维空间上没有非零的交错 $k$-线性型）。

> 续见 [nodes/def.form-on-manifold.4.md](./def.form-on-manifold.4.md)
