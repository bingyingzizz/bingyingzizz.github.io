# 给对角线加一个正数，再令它趋于零
`imp.semidefinite-minors` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `thm.sylvester-criterion` Sylvester 判据 + `prop.char-poly-splits` 复特征多项式的分解与根的和、积 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-laplace` Laplace 展开 → `prop.semidefinite-minors` 半正定的主子式判据

反过来，任取 $k$ 阶左上块 $B$ 和 $t>0$。按列的多重线性展开 $\det(B+tI)$。从指标集 $J$ 中的列取 $B$ 的列，余列取 $tI$ 的列。沿这些坐标列逐次作 Laplace 展开，每次删去相同编号的行和列，符号为正，得到 $t^{k-|J|}\det B[J,J]$。非空 $J$ 的项非负，空集给出 $t^k>0$。所以 $A+tI$ 的顺序主子式全正，由 Sylvester 判据它正定。对每个 $x\ne0$，令 $t\downarrow0$，由 $x^{\dagger}Ax+t\|x\|^2>0$ 得 $x^{\dagger}Ax\ge0$。
