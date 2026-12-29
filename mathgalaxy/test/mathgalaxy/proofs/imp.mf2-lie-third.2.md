# Ado 嵌入、积分子群与万有覆叠群
`imp.mf2-lie-third` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 + `thm.lie-subgroup-subalgebra` 子代数对应的连通 Lie 子群 + `prop.lie-group-hom-differential` Lie 群同态的微分 → `thm.lie-third` Lie 第三定理

**外部输入二：万有覆叠群。** 对每个连通 Lie 群 $H$，存在单连通 Lie 群 $G$ 和光滑覆叠映射 $p:G\to H$，且 $p$ 是群同态（Lee，定理 7.7）。$G$ 称为 $H$ 的**万有覆叠群**。这里的**光滑覆叠映射**指光滑满射 $p$，且 $H$ 的每点有开邻域 $U$，使 $p^{-1}(U)$ 的每个连通分支都被 $p$ 微分同胚地映到 $U$。因此 $p$ 是局部微分同胚。对一般的光滑映射，只要求它是拓扑覆叠还推不出这一点，例如 $\mathbb R\to\mathbb R$、$x\mapsto x^3$ 是光滑同胚，但在原点不是局部微分同胚。

> 续见 proofs/imp.mf2-lie-third.3.md
