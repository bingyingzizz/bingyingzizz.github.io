# 代入恒等态射，再用三角等式验证互逆
`imp.adjunction-triangles` · 推出 · strong 边 · 根 `../`

`def.adjunction-unit` 单位与余单位 + `prop.adjunction-naturality` 伴随双射的自然性 → `prop.adjunction-triangles` 单位、余单位与三角等式

反过来，用两条公式定义 $\Phi$ 和 $\Psi$。对 $a:X'\to X$、$b:Y\to Y'$，由自然性得 $\Phi(bfF(a))=G(b)\Phi(f)a$，故 $\Phi$ 对两变量自然。利用余单位和单位的自然性，再用三角等式，得
$$\Psi\Phi(f)=\varepsilon_YFG(f)F(\eta_X)=f\varepsilon_{FX}F(\eta_X)=f,$$
$$\Phi\Psi(g)=G(\varepsilon_Y)GF(g)\eta_X=G(\varepsilon_Y)\eta_{GY}g=g.$$
故二者互逆。它们在相应恒等箭头上的值恰为给定的单位与余单位，且前半段表明任何给出这两族分量的伴随双射都只能由上述公式确定。
