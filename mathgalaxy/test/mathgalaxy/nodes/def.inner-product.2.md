# 内积　`def.inner-product`　·　续页（第 2 页）
[在星图里打开](../#n=def.inner-product)　·　第 1 页 [nodes/def.inner-product.md](./def.inner-product.md)

## 陈述（续）
设 $V$ 是 $K$-向量空间（$K = \mathbb{R}$ 或 $\mathbb{C}$）。映射

$$\langle \cdot, \cdot \rangle : V \times V \longrightarrow K$$

叫 $V$ 上的**内积**，当且仅当对一切 $u, v, w \in V$、$c \in K$：

- **对第一变元线性**：$\langle u + c\,w, v \rangle = \langle u, v \rangle + c\langle w, v \rangle$；
- **共轭对称**：$\langle v, u \rangle = \overline{\langle u, v \rangle}$（$K = \mathbb{R}$ 时就是对称）；
- **正定**：$\langle v, v \rangle \ge 0$，且 $\langle v, v \rangle = 0 \iff v = 0$。

配上内积的 $V$ 叫**内积空间**。实数情形下内积就是正定对称双线性型。

标准例子：$K^{n}$ 上的内积 $\langle x, y \rangle := \sum_i x_i\, \overline{y_i}$。

> 续见 [nodes/def.inner-product.3.md](./def.inner-product.3.md)
