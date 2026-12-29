# 从拟逆检验全忠实并由本质满选择拟逆
`imp.ac-equiv-criterion` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.cat-equivalence` 范畴等价 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.essentially-surjective` 本质满 → `thm.equivalence-criterion` 等价函子的判据

**从拟逆得到两个条件。** 设有自然同构 $\beta:GF\to 1_{\mathcal C}$ 和 $\varepsilon:FG\to 1_{\mathcal D}$。每个 $Y$ 都同构于 $F(GY)$，所以 $F$ 本质满。对 $f:X\to X'$，自然性给出
$$GF(f)=\beta_{X'}^{-1}f\beta_X.$$
两端的同构可以消去，故 $F(f)$ 决定 $f$，即 $F$ 忠实。同样，$FG(h)=\varepsilon_{Y'}^{-1}h\varepsilon_Y$ 表明 $G$ 忠实。

现在给定 $h:FX\to FX'$。令 $f=\beta_{X'}G(h)\beta_X^{-1}$，代入第一式得到 $GF(f)=G(h)$。这一步要消去的是 $G$。由刚证得的忠实性，$F(f)=h$，所以 $F$ 也满。这一方向没有作任何选择。

> 续见 proofs/imp.ac-equiv-criterion.2.md
