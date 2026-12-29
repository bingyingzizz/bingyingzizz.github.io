# 比较两组对偶基，再把一组对偶基经微分搬到像点
`imp.tensor-contraction-laws` · 推出 · strong 边 · 根 `../`

`def.tensor-contraction` 缩并 + `def.dual-basis` 对偶基 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `def.tensor-pullback` 张量场的拉回 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.tensor-contraction-laws` 缩并的良定义性与运算律

**(4)** 取 $T_pN$ 的基 $(e_a)$ 与对偶基 $(\varepsilon^a)$。对局部逆用 `prop.differential-chain-rule`，知 $\mathrm dF_p$ 是线性同构，所以 $(\mathrm dF_pe_a)$ 是 $T_{F(p)}M$ 的基，它的对偶基是 $\bigl(\varepsilon^a\circ(\mathrm dF_p)^{-1}\bigr)$。把 `def.tensor-pullback` 中的公式代入缩并公式，得到用这组基与对偶基计算的 $T_{F(p)}$ 的缩并。由 (1)，它等于 $(\mathrm C^i_{\ j}T)_{F(p)}$ 在相应自变量上的值，即 $F^*(\mathrm C^i_{\ j}T)$ 在 $p$ 处的值。∎
