# 用泛元代替追元素
`imp.five-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.image` 像 / 余像 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.mono` 单态射与满态射 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-cokernel` 核与余核 + `def.additive-category` 加法范畴 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 → `thm.five-lemma` 五引理

**满性。** 从 $B_3$ 的恒等泛元 $b$ 开始，目标是在某个满射定义域细化后把它写成 $\alpha_3$ 的像。用逆态射 $\alpha_4^{-1}$ 定义 $a_4=\alpha_4^{-1}g_3 b$，由 $\alpha_5$ 单及 $g_4g_3=0$ 得 $f_4a_4=0$。正合性和拉回提升给出 $a_3$ 满足 $f_3a_3=a_4$。于是 $b-\alpha_3a_3$ 落在 $\ker g_3=\operatorname{im}g_2$，细化后写成 $g_2 b_2$。再用逆态射 $\alpha_2^{-1}$ 置 $a_2=\alpha_2^{-1}b_2$，有 $b=\alpha_3(a_3+f_2a_2)$。所得两个细化的复合是满射到 $B_3$，经 

> 续见 proofs/imp.five-lemma.5.md
