# 线性映射 ⟷ 矩阵　`thm.matrix-linear-map`　·　续页（第 2 页）
[在星图里打开](../#n=thm.matrix-linear-map)　·　第 1 页 [nodes/thm.matrix-linear-map.md](./thm.matrix-linear-map.md)

## 陈述（续）
设 $K$ 是域，$V$ 的有序基为 $\mathcal{B} = (v_1, \ldots, v_n)$，$W$ 的有序基为 $\mathcal{C} = (w_1, \ldots, w_m)$，其中 $m,n\ge1$，两者都是有限维 $K$-向量空间。设 $T:V\to W$ 为线性映射。

称 $m \times n$ 矩阵 $[T]_{\mathcal{B}}^{\mathcal{C}}$ 为 $T$ 在这两组基下的**矩阵**，其中第 $j$ 列是 $T(v_j)$ 在 $\mathcal{C}$ 下的坐标。

对任意 $v\in V$，矩阵乘法给出像的坐标：
$$[T(v)]_{\mathcal C}=[T]_{\mathcal B}^{\mathcal C}[v]_{\mathcal B}.$$

映射 $T \mapsto [T]_{\mathcal{B}}^{\mathcal{C}}$ 是 $K$-向量空间的同构

$$\operatorname{Hom}_K(V, W) \;\cong\; M_{m \times n}(K)$$

并且**复合对应乘法**：若 $T : V \to W$、$S : W \to U$ 为线性映射，并给正维有限维空间 $U$ 选定有序基 $\mathcal E$，则

> 续见 [nodes/thm.matrix-linear-map.3.md](./thm.matrix-linear-map.3.md)
