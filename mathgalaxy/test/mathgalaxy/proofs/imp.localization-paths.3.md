# 用添加形式逆的有限链验证局部化的泛性质
`imp.localization-paths` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 + `def.natural-transformation` 自然变换 → `prop.localization-paths` 小范畴的局部化存在

**自然变换的延拓。** 设 $F,G$ 都反转 $W$，$\alpha:F\to G$ 是自然变换。延拓后的分量只能取原来的 $\alpha_X$。对 $w:X\to Y$，由 $G(w)\alpha_X=\alpha_YF(w)$ 得
$$G(w)^{-1}\alpha_Y=\alpha_X F(w)^{-1}.$$
因此自然性也对形式逆成立，逐段复合即对所有链成立。预复合在对象上双射，在每个态射集上也双射，故给出所述同构。
