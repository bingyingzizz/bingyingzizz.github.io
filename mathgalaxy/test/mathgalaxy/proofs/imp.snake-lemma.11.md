# 拉回造连接态射，沿满态射换测试对象验正合
`imp.snake-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 + `def.mono` 单态射与满态射 → `thm.snake-lemma` 蛇引理

**自然性。** 设给定从此图到另一张同样形状的交换图的态射，记它在 $\ker c$ 和 $\operatorname{coker}a$ 上诱导的态射为 $u,v$，另一图的连接态射为 $\delta'$。以上述拉回的 $q:P\to\ker c$ 为测试态射，提升和原像可取 $p,\beta$。将这两个箭头分别后复合图态射在 $B,A'$ 上的分量，由方块交换得到 $uq$ 在另一图中的提升和原像。因此计算规则给出 $\delta'uq=v\pi_a\beta=v\delta q$。由于 $q$ 满

> 续见 proofs/imp.snake-lemma.12.md
