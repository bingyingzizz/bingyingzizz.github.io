# 从拟逆检验全忠实并由本质满选择拟逆
`imp.ac-equiv-criterion` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.cat-equivalence` 范畴等价 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.essentially-surjective` 本质满 → `thm.equivalence-criterion` 等价函子的判据

**由两个条件构造拟逆。** 给定 $h:Y\to Z$，由全忠实性取唯一的 $G(h):GY\to GZ$ 满足
$$F(G(h))=\varepsilon_Z^{-1}h\varepsilon_Y.$$
当 $h=1_Y$ 时右端为恒等箭头，唯一性给出 $G(1_Y)=1_{GY}$。对 $k:Z\to W$，有
$$F(G(k)G(h))=\varepsilon_W^{-1}k\varepsilon_Z\varepsilon_Z^{-1}h\varepsilon_Y=F(G(kh)).$$
由忠实性得到复合律。因此 $G$ 是函子，定义式改写为 $h\varepsilon_Y=\varepsilon_ZFG(h)$，恰是 $\varepsilon$ 的自然性。

> 续见 proofs/imp.ac-equiv-criterion.4.md
