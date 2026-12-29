# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**构造 $\delta$。** 令 $K = \ker c$，$P = B \times_{C} K$，投影 $p : P \to B$、$q : P \to K$；$g$ 满，故由满态射的拉回稳定性，$q$ 满。由 $g' b p = c g p = c\, i_{c} q = 0$ 与下行在 $B'$ 处正合且 $f'$ 单，有唯一 $\beta : P \to A'$ 使 $f' \beta = b p$。设 $t : T \to P$ 满足 $q t = 0$，则 $g p t = 0$，由上行在 $B$ 处正合，取满态射 $e:T'\to T$ 使 $p t e = f s$。于是 $f' \beta t e = b f s = f' a s$，故在细化后 

> 续见 proofs/imp.snake-lemma.4.md
