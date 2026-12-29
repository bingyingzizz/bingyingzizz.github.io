# Lie 代数　`def.lie-algebra`　·　说明
根 `../`

对 $u\in\mathbb R^3$，令 $\hat u$ 为线性映射 $w\mapsto u\times w$ 的矩阵。它是反对称矩阵，并且 $u\mapsto\hat u$ 是 $\mathbb R^3$ 到三阶实反对称矩阵空间 $\mathfrak{so}(3)$ 的线性同构。由 Jacobi 恒等式与反称性，$u\times(v\times w)-v\times(u\times w)=(u\times v)\times w$，即 $[\hat u,\hat v]=\widehat{u\times v}$。因此这个 Lie 代数同构于配以交换子的 $\mathfrak{so}(3)$。

**阿贝尔情形。** 零括号满足 Lie 代数公理。实直线加法群与圆周群的 Lie 代数同为一维零括号代数，但前者不紧，后者紧。仅凭 Lie 代数无法区分这两个群。

**术语撞车**：「$\mathfrak{g}$ 是 Lie 代数」与「$A$ 是（结合）代数」是两件事。Lie 代数一般不结合，$[X,[Y,Z]]$ 与 $[[X,Y],Z]$ 之差恰是 Jacobi 里那一项。

> 续见 notes/def.lie-algebra.3.md
