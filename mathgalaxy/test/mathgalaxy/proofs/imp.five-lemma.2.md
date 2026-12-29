# 用泛元代替追元素
`imp.five-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.image` 像 / 余像 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.mono` 单态射与满态射 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-cokernel` 核与余核 + `def.additive-category` 加法范畴 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 → `thm.five-lemma` 五引理

是满态射；正合的泛元提升判据也直接保证在正合处可作这样的提升。以下每次提升都允许这样替换定义域。由 `def.mono`，满态射可右消去，故其复合仍满，细化后成立的等式在原定义域上也成立。

> 续见 proofs/imp.five-lemma.3.md
