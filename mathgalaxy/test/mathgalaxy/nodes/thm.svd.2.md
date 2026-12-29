# 奇异值分解　`thm.svd`　·　续页（第 2 页）
[在星图里打开](../#n=thm.svd)　·　第 1 页 [nodes/thm.svd.md](./thm.svd.md)

## 陈述（续）
设 $A\in M_{m\times n}(\mathbb K)$，其中 $\mathbb K=\mathbb R$ 或 $\mathbb C$，用 $r$ 表示矩阵的秩 $\operatorname{rank}A$，$A^{\dagger}$ 表示共轭转置（实情形为转置）。则存在正交矩阵（复情形为酉矩阵）$U\in M_m(\mathbb K)$、$V\in M_n(\mathbb K)$，使

$$A=U\Sigma V^{\dagger},\qquad\Sigma\in M_{m\times n}(\mathbb R).$$

$\Sigma$ 仅前 $r$ 个对角元非零，依次为 $\sigma_1\ge\cdots\ge\sigma_r>0$，它们正是 $A$ 的非零奇异值。$A^{\dagger} A$ 与 $AA^{\dagger}$ 有相同的正特征值 $\sigma_1^2,\ldots,\sigma_r^2$，重数也相同。若 $r=0$，则 $\Sigma=0$，全部奇异值为零。

> 续见 [nodes/thm.svd.3.md](./thm.svd.3.md)
