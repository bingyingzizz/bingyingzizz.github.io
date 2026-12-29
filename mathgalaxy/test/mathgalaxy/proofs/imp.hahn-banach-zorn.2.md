# Zorn 引理：把延拓推到整个空间
`imp.hahn-banach-zorn` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.norm` 范数 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.hahn-banach` Hahn–Banach 定理

所有受 $p$ 控制的线性延拓按延拓关系排序，其中包含 $f$。非空链的并在定义域之并上良定义，任意两个向量都属于某个共同定义域，故线性及控制条件保持。空链以 $f$ 为上界。由 Zorn 引理取极大延拓；若其定义域不是全空间，则上述一步延拓与极大性矛盾。

> 续见 proofs/imp.hahn-banach-zorn.3.md
