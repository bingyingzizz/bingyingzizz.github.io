# 在子空间中沿相反方向变分，刻画正交余项
`imp.fa-projconvex-subspace` · 推出 · strong 边 · 根 `../`

`thm.projection-convex` 凸闭集的最近点 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.projection-subspace` 闭子空间的正交投影

闭子空间 $E$ 含零向量且凸，故由凸闭集投影定理，每个 $x\in H$ 都有唯一的最近点 $y=P_E x$。对任意 $v\in E$，在变分不等式中分别取 $z=y+v$ 和 $z=y-v$，得 $\operatorname{Re}\langle x-y,v\rangle=0$。复空间中再以 $iv$ 代替 $v$，由 $\langle x-y,iv\rangle=-i\langle x-y,v\rangle$ 得虚部也为零。

反之，若 $y\in E$ 且 $x-y\perp E$，则对每个 $z\in E$ 都有 $\langle x-y,z-y\rangle=0$。变分刻画给出 $y=P_E x$。

> 续见 proofs/imp.fa-projconvex-subspace.2.md
