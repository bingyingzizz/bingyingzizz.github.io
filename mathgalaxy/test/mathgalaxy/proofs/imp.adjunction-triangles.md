# 代入恒等态射，再用三角等式验证互逆
`imp.adjunction-triangles` · 推出 · strong 边 · 根 `../`

`def.adjunction-unit` 单位与余单位 + `prop.adjunction-naturality` 伴随双射的自然性 → `prop.adjunction-triangles` 单位、余单位与三角等式

从伴随出发，把 $\Phi$ 对第二变量的自然性用于 $1_{FX}$，得到 $\Phi(f)=G(f)\eta_X$。同理，把逆双射对第一变量的自然性用于 $1_{GY}$，得 $\Phi^{-1}(g)=\varepsilon_YF(g)$。于是对 $a:X\to X'$、$b:Y\to Y'$，
$$GF(a)\eta_X=\Phi(Fa)=\eta_{X'}a,\qquad b\varepsilon_Y=\Phi^{-1}(Gb)=\varepsilon_{Y'}FG(b).$$
这给出两族分量的自然性。将 $g=\eta_X$ 和 $f=\varepsilon_Y$ 分别代入逆、正公式便得到三角等式。

> 续见 proofs/imp.adjunction-triangles.2.md
