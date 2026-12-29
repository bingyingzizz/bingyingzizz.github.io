# 把向量场看作函数空间上的算子，沿用算子交换子的 Lie 代数结构
`imp.mf-bracket-liealgebra` · 推出 · strong 边 · 根 `../`

`def.lie-bracket` Lie 括号 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `prop.commutator-lie-algebra` 交换子 Lie 代数 → `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数

光滑向量场按点相加和作实数倍仍光滑，因而构成实向量空间。由 `prop.vector-field-derivation`，每个 $X\in\mathfrak X(M)$ 给出线性算子 $f\mapsto Xf$，不同的向量场给出不同的算子。因此 $\mathfrak X(M)$ 可以看作 $C^\infty(M)$ 上全体实线性算子的一个线性子空间。

这些算子以复合为乘法，构成实结合代数。按 `def.lie-bracket`，向量场的括号就是算子的交换子。由 `prop.lie-bracket-coordinate`，两个光滑向量场的括号仍是光滑向量场，故上述子空间对交换子封闭。由 `prop.commutator-lie-algebra`，$\mathfrak X(M)$ 是实 Lie 代数。

> 续见 proofs/imp.mf-bracket-liealgebra.2.md
