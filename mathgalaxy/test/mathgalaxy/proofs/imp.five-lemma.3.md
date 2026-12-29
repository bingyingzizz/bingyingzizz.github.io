# 用泛元代替追元素
`imp.five-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.image` 像 / 余像 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.mono` 单态射与满态射 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-cokernel` 核与余核 + `def.additive-category` 加法范畴 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 → `thm.five-lemma` 五引理

**单性。** 设 $t:T\to A_3$ 满足 $\alpha_3t=0$。由 $\alpha_4$ 单，$f_3t=0$。正合性给出 $t=f_2s$（必要时沿满射细化）。于是 $g_2\alpha_2s=0$，细化后取 $r'$ 使 $\alpha_2s=g_1r'$。再沿满射 $\alpha_1$ 细化，令 $r'=\alpha_1r$。交换性及 $\alpha_2$ 单给出 $s=f_1r$，故 $t=f_2f_1r=0$。由于细化映射满，原来的 $t$ 为零。

> 续见 proofs/imp.five-lemma.4.md
