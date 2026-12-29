# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**在 $\operatorname{coker} a$ 处正合。** 设 $s : T \to \operatorname{coker} a$，$\bar f' s = 0$。换测试对象后 $s = \pi_{a} y$。$\pi_{b} f' y = 0$，再换后 $f' y = b x$。于是 $c g x = g' b x = g' f' y = 0$，故 $g x = i_{c} t$。按计算规则 $\delta t = \pi_{a} y = s$。

> 续见 proofs/imp.snake-lemma.10.md
