# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**在 $\ker b$ 处正合。** 设 $t : T \to \ker b$，$\bar g t = 0$。则 $g i_{b} t = 0$，换测试对象后 $i_{b} t = f s$。$f' a s = b f s = 0$，$f'$ 单故 $a s = 0$，即 $s = i_{a} r$，从而 $t = \bar f r$。

> 续见 proofs/imp.snake-lemma.8.md
