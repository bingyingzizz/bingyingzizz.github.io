# 极分解　`thm.polar-decomposition`
矩形矩阵的极分解与方阵的酉延拓
layer 44 · 定理 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=thm.polar-decomposition)　·　[节点索引](../index.md)

设 $A\in M_{m\times n}(\mathbb K)$，$\mathbb K=\mathbb R$ 或 $\mathbb C$。令 $P=\sqrt{A^{\dagger}A}$，$Q=\sqrt{AA^{\dagger}}$。则
$$A=WP=QW.$$
其中 $W$ 在 $\ker A$ 上为零，在 $(\ker A)^\perp$ 上等距地映到 $\operatorname{im}A$。满足这些条件的 $W$ 唯一。

当 $m=n$ 时还可取酉矩阵（实情形为正交矩阵）$U$ 使 $A=UP=QU$。在这种分解中半正定因子唯一，$U$ 唯一当且仅当 $A$ 可逆。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.polar-decomposition.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 7.70, 7.93 (polar decomposition)；Horn–Johnson, Matrix Analysis, 2nd ed., Theorem 7.3.1, p. 449（方阵的酉延拓；矩形情形原书要求行或列标准正交，核上取零的版本另证）

> 说明见 `notes/thm.polar-decomposition.md`

引用：`thm.polar-decomposition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
