# 在满射纤维中选点与沿满射提升恒等映射
`imp.ac-set-projective` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.choicefn` 选择函数 + `def.projective-object` 投射 / 内射对象 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 → `prop.set-projective-choice` 集合的投射性与选择公理

所以 $E$ 是 $\mathbf{Set}_U$ 的对象。因各 $A_i$ 非空，投影 $E\to I$，$(i,a)\mapsto i$ 是满射，从而是满态射。由 $I$ 投射，恒等映射 $1_I$ 沿此投影的提升给出截面 $i\mapsto(i,a_i)$，其中 $a_i\in A_i$。故 $i\mapsto a_i$ 是族 $(A_i)_{i\in I}$ 的选择函数。
