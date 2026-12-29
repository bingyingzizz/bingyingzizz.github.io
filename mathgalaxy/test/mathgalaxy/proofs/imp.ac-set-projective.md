# 在满射纤维中选点与沿满射提升恒等映射
`imp.ac-set-projective` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.choicefn` 选择函数 + `def.projective-object` 投射 / 内射对象 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 → `prop.set-projective-choice` 集合的投射性与选择公理

由 `prop.set-mono-epi`，集合范畴中的满态射恰为满射。

假设选择公理成立。给定 $U$-小集合之间的满射 $q:B\to Y$ 和映射 $h:X\to Y$。由 `prop.universe-closure`，各纤维 $q^{-1}(h(x))$ 作为 $B$ 的子集都是 $U$-小集合，它们非空，指标集 $X$ 也是 $U$-小集合。取这一族的选择函数 $x\mapsto b_x$，便有 $q(b_x)=h(x)$，即得到提升。因此每个 $X$ 都投射。

> 续见 proofs/imp.ac-set-projective.2.md
