# 拼接自然性方块，并把分量族编码成函数
`imp.natural-composition` · 推出 · strong 边 · 根 `../`

`def.natural-transformation` 自然变换 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 → `prop.natural-composition` 自然变换的复合与大小

取自然变换 $\alpha:F\to G$、$\beta:G\to H$。任意 $f:X\to Y$ 满足
$$H(f)\beta_X\alpha_X=\beta_YG(f)\alpha_X=\beta_Y\alpha_Y F(f),$$
两步分别用 $\beta$ 和 $\alpha$ 的自然性。这就验证了 $(\beta\alpha)_X=\beta_X\alpha_X$ 的自然性。恒等分量满足 $F(f)1_{F(X)}=1_{F(Y)}F(f)$。复合的结合律与单位律在每个分量上由 $\mathcal D$ 的范畴公理给出。

> 续见 proofs/imp.natural-composition.2.md
