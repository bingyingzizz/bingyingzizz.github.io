# 偏导数　`def.partial-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.partial-derivative)　·　第 1 页 [nodes/def.partial-derivative.md](./def.partial-derivative.md)

## 陈述（续）
设 $U \subseteq \mathbb{R}^{n}$ 是开集，$f : U \to \mathbb{R}^{m}$，$a \in U$。$f$ 在 $a$ 处关于第 $j$ 个变元的**偏导数**是（若该极限存在）

$$\frac{\partial f}{\partial x_j}(a) := \lim_{h \to 0} \frac{f(a + h e_j) - f(a)}{h}$$

其中 $e_j$ 是第 $j$ 个标准基向量。也就是说，**只让第 $j$ 个坐标动**，其余固定，就是一个一元导数。

高阶偏导写成 $\partial^{\alpha} f = \partial_1^{\alpha_1} \cdots \partial_n^{\alpha_n} f$（$\alpha$ 是多重指标，见 `def.multi-index`）。这里按从右向左的次序求导，不默认可以交换次序。若至多 $k$ 阶的所有偏导数均存在且连续，记作 $f\in C^k(U)$。

> 续见 [nodes/def.partial-derivative.3.md](./def.partial-derivative.3.md)
