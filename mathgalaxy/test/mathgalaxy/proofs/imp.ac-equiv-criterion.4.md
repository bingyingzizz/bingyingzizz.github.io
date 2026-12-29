# 从拟逆检验全忠实并由本质满选择拟逆
`imp.ac-equiv-criterion` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `def.cat-equivalence` 范畴等价 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.essentially-surjective` 本质满 → `thm.equivalence-criterion` 等价函子的判据

最后把 $\varepsilon_{FX}:FGFX\to FX$ 唯一提升为 $\beta_X:GFX\to X$。把逆箭头也提升，两个复合经 $F$ 都成为恒等箭头，由忠实性知它们本身也是恒等箭头。对 $f:X\to X'$，由 $\varepsilon$ 的自然性，
$$F(\beta_{X'}GF(f))=\varepsilon_{FX'}FG(F(f))=F(f)\varepsilon_{FX}=F(f\beta_X).$$
再消去 $F$ 得 $\beta_{X'}GF(f)=f\beta_X$。于是 $\beta$ 是自然同构，$G$ 是 $F$ 的拟逆。
