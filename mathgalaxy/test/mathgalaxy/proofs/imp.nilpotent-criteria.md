# 在代数闭包上判定根，再比较底域中的系数
`imp.nilpotent-criteria` · 推出 · strong 边 · 根 `../`

`def.nilpotent` 幂零 + `thm.algebraic-closure-exists` 代数闭包的存在性 + `def.determinant` 行列式 + `prop.char-poly-basic` 特征多项式的系数与根 + `thm.cayley-hamilton` Cayley–Hamilton 定理 → `prop.nilpotent-criteria` 幂零算子的特征多项式判据

取底域的一个代数闭包，把 $T$ 的矩阵视作这个扩域上的矩阵。行列式的置换展开只涉及底域系数的和与积，故扩域后特征多项式不变。

若 $T^s=0$，这个矩阵等式在扩域后仍成立。对非零特征向量 $v$，有 $0=T^sv=\lambda^sv$，故 $\lambda=0$。

反过来，若在代数闭包中所有特征值均为零，由特征多项式的根判据，特征多项式的所有根都是零。它在代数闭包中分裂且为 $n$ 次首一多项式，因而等于 $x^n$。系数均在底域中，这个等式在底域也成立。

> 续见 proofs/imp.nilpotent-criteria.2.md
