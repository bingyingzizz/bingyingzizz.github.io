# 在满射纤维中选点与沿满射提升恒等映射
`imp.ac-set-projective` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.choicefn` 选择函数 + `def.projective-object` 投射 / 内射对象 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 → `prop.set-projective-choice` 集合的投射性与选择公理

反之，设 $I$ 和各 $A_i$ 都是 $U$-小集合，且各 $A_i$ 非空。先验证不交并
$$E=\bigsqcup_{i\in I}A_i=\bigcup_{i\in I}\bigl(\{i\}\times A_i\bigr)$$
仍是 $U$-小集合。对每个 $i\in I$，由宇宙的传递性，$i\in U$。由 `prop.universe-closure`，单点集 $\{i\}$ 属于 $U$，有序对的集合 $\{i\}\times A_i$ 也属于 $U$。于是 $i\mapsto\{i\}\times A_i$ 是从 $I\in U$ 到 $U$ 的函数，由 `def.universe` 的第 4 条，这族集合的并 $E$ 属于 $U$。

> 续见 proofs/imp.ac-set-projective.3.md
