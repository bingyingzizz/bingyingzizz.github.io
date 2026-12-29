# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**在 $\ker c$ 处正合。** 设 $\delta t = 0$。换测试对象后取 $x, y$ 满足规则中的两式（$q$ 满），于是 $\pi_{a} y = 0$；再换测试对象后 $y = a z$。则 $b(x - f z) = f' y - f' a z = 0$，故 $x - f z = i_{b} w$，而 $i_{c} \bar g w = g(x - f z) = i_{c} t$，即 $\bar g w = t$。

> 续见 proofs/imp.snake-lemma.9.md
