# Ado 嵌入、积分子群与万有覆叠群
`imp.mf2-lie-third` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 → `thm.lie-third` Lie 第三定理

**构造。** 由 Ado 定理取单的 Lie 代数同态 $\rho:\mathfrak g\to\mathfrak{gl}(N,\mathbb R)$，右边是全体实 $N$ 阶矩阵配以交换子。在 $\operatorname{GL}(N,\mathbb R)$ 上，矩阵 $A$ 生成的左不变向量场是 $X_A(x)=xA$。由 `prop.lie-bracket-coordinate`，

$$[X_A,X_B](x)=xAB-xBA=x(AB-BA),$$

> 续见 proofs/imp.mf2-lie-third.4.md
