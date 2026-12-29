# 在代数闭包上判定根，再比较底域中的系数
`imp.nilpotent-criteria` · 推出 · strong 边 · 根 `../`

`def.nilpotent` 幂零 + `thm.algebraic-closure-exists` 代数闭包的存在性 + `def.determinant` 行列式 + `prop.char-poly-basic` 特征多项式的系数与根 + `thm.cayley-hamilton` Cayley–Hamilton 定理 → `prop.nilpotent-criteria` 幂零算子的特征多项式判据

若 $\chi_T=x^n$，由 Cayley–Hamilton 定理，$T^n=0$，这又给出幂零性。特征多项式的次高次项系数和常数项分别为 $-\operatorname{tr}T$ 与 $(-1)^n\det T$，因此二者均为零。
