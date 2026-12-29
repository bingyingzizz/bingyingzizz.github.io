# 特征子空间 + 极小多项式 $\implies$ 可对角化判据
`imp.diagonalizable` · 推出 · strong 边 · 根 `../`

`prop.eigenspace-multiplicity` 几何重数不超过代数重数 + `prop.diagonalizable-minimal` 用极小多项式判定可对角化 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 → `thm.diagonalizable` 可对角化判据

零维时采用空积与空和约定。一般情形，若 $\sum_i v_i=0$ 且 $v_i\in E_{\lambda_i}$，施以 $\prod_{j\ne i}(T-\lambda_j I)$ 就得到 $\prod_{j\ne i}(\lambda_i-\lambda_j)v_i=0$，故每个 $v_i=0$。于是特征空间之和为直和。它等于全空间当且仅当维数之和为 $n$，也当且仅当各空间的基拼成特征基。这证明了前三条等价。

由几何重数上界，各特征子空间维数不超过对应代数重数。特征多项式在底域分裂，代数重数之和为 $n$，故所有不等式同时取等当且仅当维数之和为 $n$。这证明 (3) 与 (4) 等价。

> 续见 proofs/imp.diagonalizable.2.md
