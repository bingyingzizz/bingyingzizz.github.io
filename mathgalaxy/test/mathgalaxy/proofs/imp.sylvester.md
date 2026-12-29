# 从顺序主子式逐阶配方
`imp.sylvester` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `prop.char-poly-splits` 复特征多项式的分解与根的和、积 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-laplace` Laplace 展开 → `thm.sylvester-criterion` Sylvester 判据

若 $A$ 正定，任取主子矩阵，把对应向量在未选坐标处补零即可看出限制仍正定。由正定的谱判据，主子矩阵的特征值全正，由特征值乘积公式，行列式为这些特征值之积（实矩阵也可看成复矩阵），故所有主子式为正，特别是各 $D_k>0$。

> 续见 proofs/imp.sylvester.2.md
