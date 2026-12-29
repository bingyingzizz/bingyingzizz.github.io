# 先在像上定义等距映射，再决定核上的取值
`imp.polar-decomposition` · 推出 · strong 边 · 根 `../`

`prop.positive-square-root` 半正定平方根的存在与唯一性 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `thm.vsbasis` 基扩充定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `thm.polar-decomposition` 极分解

因 $x^{\dagger}A^{\dagger}Ax=\|Ax\|^2$，半正定平方根 $P$ 存在且唯一。由 $\|Px\|^2=\|Ax\|^2$ 可知 $\ker P$ 与 $\ker A$ 相同。由 $P$ 自伴，$y$ 与所有 $Px$ 正交当且仅当 $Py$ 与所有 $x$ 正交，即 $Py=0$。所以 $(\operatorname{im}P)^\perp=\ker P$。由有限维子空间的正交分解，像 $\operatorname{im}P$ 就是核的正交补 $(\ker A)^\perp$。核相同保证 $Px\mapsto Ax$ 良定义。这一线性映射的像恰为 $\operatorname{im}A$，且 $P^2=A^{\dagger}A$ 给出 $\langle Px,Py\rangle=\langle Ax,Ay\rangle$。令它在核上取零，得到 $W$。因这两部分取值都已确定，$W$ 唯一。

> 续见 proofs/imp.polar-decomposition.2.md
