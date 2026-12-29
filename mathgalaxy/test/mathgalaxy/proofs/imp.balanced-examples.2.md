# 商群检测满性，分数给出不可逆的单满环同态
`imp.balanced-examples` · 推出 · strong 边 · 根 `../`

`def.balanced-category` 平衡范畴 + `def.mono` 单态射与满态射 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `prop.bijection-inverse` 双射与双侧逆 + `def.category-of-abelian-groups` 阿贝尔群范畴 Ab + `def.quotient-group` 商群 + `def.category-of-rings` 环范畴 → `prop.balanced-examples` 集合、阿贝尔群与环范畴的平衡性

含入 $\mathbb Z\to\mathbb Q$ 是单射，因而左可消。它不是双射，而环范畴中的同构必有双侧逆映射，所以它不是同构。任意两个从 $\mathbb Q$ 到同一环 $R$ 的环同态若在整数上一致，设 $1$ 的共同像为幂等元 $e$。两者的像均落在以 $e$ 为单位的环 $eRe$，且 $1/n$ 的像必须是 $ne$ 在其中的唯一逆元。故二者在所有分数上一致，即含入也是满态射。保幺情形令 $e=1$ 即可。
