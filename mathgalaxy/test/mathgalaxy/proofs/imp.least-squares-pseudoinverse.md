# 用法方程检验四个 Penrose 条件
`imp.least-squares-pseudoinverse` · 推出 · strong 边 · 根 `../`

`thm.least-squares` 列满秩最小二乘 + `prop.pseudoinverse-svd` 伪逆的存在唯一性 + `prop.orthogonal-projection-criterion` 正交投影的幂等与自伴判据 + `def.pseudoinverse` 伪逆 + `def.inner-product` 内积 → `prop.least-squares-pseudoinverse` 列满秩矩阵的伪逆与最小二乘解

设 $A$ 列满秩。令 $B=(A^{\dagger}A)^{-1}A^{\dagger}$，则 $BA=I$。由最小二乘公式，对每个 $b$，$ABb$ 是 $b$ 到列空间的正交投影。由正交投影的自伴判据，$\langle ABx,y\rangle=\langle x,ABy\rangle$。取 $x,y$ 为各坐标向量，逐项得到 $(AB)^{\dagger}=AB$。再由 $BA=I$ 得 $ABA=A$、$BAB=B$ 和 $(BA)^{\dagger}=BA$。由伪逆的唯一性知 $A^+=B$，代入解的公式即得 $x=A^+b$。
