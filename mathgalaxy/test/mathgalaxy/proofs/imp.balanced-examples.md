# 商群检测满性，分数给出不可逆的单满环同态
`imp.balanced-examples` · 推出 · strong 边 · 根 `../`

`def.balanced-category` 平衡范畴 + `def.mono` 单态射与满态射 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `prop.bijection-inverse` 双射与双侧逆 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.quotient-group` 商群 + `def.category-of-rings` 环范畴 → `prop.balanced-examples` 集合、阿贝尔群与环范畴的平衡性

集合情形由单满即双射及双射的逆得到。若阿贝尔群同态 $f:G\to H$ 单且满，则核的含入与零映射经 $f$ 后相同，故核为零。商映射 $H\to H/f(G)$ 与零映射预合成 $f$ 后相同，故商群为零。因此 $f$ 双射，其逆由加法的保持性也是同态。

> 续见 proofs/imp.balanced-examples.2.md
