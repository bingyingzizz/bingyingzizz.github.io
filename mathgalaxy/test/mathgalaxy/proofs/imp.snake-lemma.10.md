# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**在 $\operatorname{coker} b$ 处正合。** 设 $r : T \to \operatorname{coker} b$，$\bar g' r = 0$。换测试对象后 $r = \pi_{b} z$，且 $\pi_{c} g' z = 0$，再换后 $g' z = c w$；$g$ 满，再换后 $w = g x$。则 $g'(z - b x) = c w - c g x = 0$，再换后 $z - b x = f' y$。故 $r = \pi_{b} z = \pi_{b} f' y = \bar f' \pi_{a} y$。

> 续见 proofs/imp.snake-lemma.11.md
