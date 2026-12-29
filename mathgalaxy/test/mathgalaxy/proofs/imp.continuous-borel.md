# 在开集组成的生成元上检验原像
`imp.continuous-borel` · 推出 · strong 边 · 根 `../`

`prop.measurable-criterion` 可测性的两条判定准则 + `def.continuous-map` 连续映射 + `def.borel` Borel σ-代数 → `cor.continuous-measurable` 连续 ⟹ Borel 可测

设 $f : X \to Y$ 连续，即每个开集的原像是开集。

记 $Y$ 的拓扑为 $\tau_Y$。由定义 $\mathfrak B_Y=\mathcal M(\tau_Y)$，用判定准则 (2)：只需对生成元（开集）验证原像可测。对开集 $U$，$f^{-1}(U)$ 是 $X$ 中的开集，因而 $\in \mathfrak{B}_X$。故 $f$ 可测。∎

若把目标空间的可测结构扩大到 Lebesgue 族，原像未必可测，见 `ex.lebesgue-composition`。
