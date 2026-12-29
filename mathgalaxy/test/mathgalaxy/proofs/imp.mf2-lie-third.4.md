# Ado 嵌入、积分子群与万有覆叠群
`imp.mf2-lie-third` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 → `thm.lie-third` Lie 第三定理

故 $\operatorname{Lie}(\operatorname{GL}(N,\mathbb R))=\mathfrak{gl}(N,\mathbb R)$。由 `thm.lie-subgroup-subalgebra`，存在连通 Lie 子群 $H\subseteq\operatorname{GL}(N,\mathbb R)$ 以 $\rho(\mathfrak g)$ 为 Lie 代数。取万有覆叠群 $p:G\to H$。由输入二，$p$ 既是光滑群同态又是局部微分同胚，故由 `prop.lie-group-hom-differential`，$\mathrm dp_e$ 是 Lie 代数同构。于是 $\operatorname{Lie}(G)\cong\operatorname{Lie}(H)\cong\rho(\mathfrak g)\cong\mathfrak g$。

> 外部输入是 Ado 定理和万有覆叠群的存在性。
