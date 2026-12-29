# 借自由对象的伴随检验生成性
`imp.generators-abelian-sheaves` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `def.generator` 生成元集 + `def.abelian-sheaf` 阿贝尔层 + `thm.giraud` Giraud 定理 → `prop.generators-abelian-sheaves` 生成元给出阿贝尔层的生成元

由 Giraud 定理取拓扑斯的小景表示，用 `prop.free-abelian-sheaf-adjunction` 构造自由阿贝尔层。设 $u,v:M\to N$ 是不同的阿贝尔层态射。遗忘群结构后它们仍不同，由生成性存在 $X\in S$ 和 $x:X\to M$ 使 $ux\ne vx$。由自由阿贝尔层的伴随，在自然双射 $\operatorname{Hom}_{\mathcal T(\mathbf{Ab})}(\mathbb Z[X],M)\cong\operatorname{Hom}_{\mathcal T}(X,M)$ 下，$x$ 对应的态射 $\widetilde x$ 因此满足 $u\widetilde x\ne v\widetilde x$。故所给自由阿贝尔层族检测态射相等。
