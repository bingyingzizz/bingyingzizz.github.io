# 把余锥条件转化为生成元之间的关系
`imp.algebra-categories-colimits` · 推出 · strong 边 · 根 `../`

`prop.free-objects-examples` 自由对象的构造 + `def.equational-algebra` 由恒等式定义的代数结构 + `def.limit` 极限/余极限 + `thm.first-iso-algebra` 第一同构定理 + `def.algebra-congruence` 代数同余 → `prop.algebra-categories-colimits` 用生成元与关系构造余极限

对平行对 $f,g:A\rightrightarrows B$，一个以 $C$ 为顶点的余锥由满足 $hf=hg$ 的同态 $h:B\to C$ 唯一确定，因为从 $A$ 到 $C$ 的分量只能是 $hf$。这样的 $h$ 恰好把所有 $f(a)$ 与 $g(a)$ 送到相同的值。取 $B$ 中由这些点对生成的同余，按上面的核同余论证，$h$ 唯一地经过商投影分解。这就验证了余等化子的泛性质。
