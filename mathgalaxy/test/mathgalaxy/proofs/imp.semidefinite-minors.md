# 给对角线加一个正数，再令它趋于零
`imp.semidefinite-minors` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `thm.sylvester-criterion` Sylvester 判据 + `prop.char-poly-splits` 复特征多项式的分解与根的和、积 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-laplace` Laplace 展开 → `prop.semidefinite-minors` 半正定的主子式判据

半正定时，任一主子矩阵仍半正定，因为可以将向量补零。由半正定的谱判据和特征值乘积公式，其行列式是非负实数（实对称矩阵也可在复数域上计算特征多项式）。

> 续见 proofs/imp.semidefinite-minors.2.md
