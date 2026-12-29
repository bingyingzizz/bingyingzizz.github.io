# 用泛元代替追元素
`imp.five-lemma` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.image` 像 / 余像 + `prop.image-kernel-cokernel` 像就是余核的核 + `def.mono` 单态射与满态射 + `def.exact-sequence` 一般正合列 + `def.fibered-product` 纤维积 / 纤维余积 + `def.kernel-cokernel` 核与余核 + `def.additive-category` 加法范畴 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `prop.abelian-exact-local-lift` 正合的泛元提升判据 → `thm.five-lemma` 五引理

把两行中从第 $i$ 项出发的箭头分别记为 $f_i,g_i$。由 `prop.image-kernel-cokernel`，态射分解为到像的满态射和像的含入，因为余像到像的比较是同构。由 `def.exact-sequence`，在正合处，下一箭头的核就是上一箭头的像。这里把任意以 $Y$ 为靶的态射称为 $Y$ 的泛元。若泛元 $t:T\to Y$ 穿过某态射的像，则按 `def.fibered-product` 沿到像的满态射取拉回，可以在满射 $T'\to T$ 后真正提升。根据满态射的拉回稳定性，投影确

> 续见 proofs/imp.five-lemma.2.md
