# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**复合为零。** $\bar g \bar f = 0$ 与 $\bar g' \bar f' = 0$ 来自 $gf = 0$、$g'f' = 0$。对 $\delta \bar g$：取 $x = i_{b}$、$y = 0$ 即可。对 $\bar f'\delta$，用 $x=p$、$y=\beta$ 得 $\bar f'\delta q=\bar f'\pi_a\beta=\pi_b f'\beta=\pi_b b p=0$。因 $q$ 满，$\bar f'\delta=0$。

> 续见 proofs/imp.snake-lemma.7.md
