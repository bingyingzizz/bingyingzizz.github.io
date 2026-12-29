# 从奇异值分解直接读出两个伸缩因子
`dep.ln-polar-svd` · 推出 · strong 边 · 根 `../`

`thm.svd` 奇异值分解 + `prop.positive-square-root` 半正定平方根的存在与唯一性 → `thm.polar-decomposition` 极分解

取奇异值分解 $A=U\Sigma V^{\dagger}$，设正奇异值共 $r$ 个，排在最前。把 $\Sigma$ 的正项换为 $1$ 得矩形阵 $J$，令 $D_n$ 与 $D_m$ 为分别补零至 $n$ 阶与 $m$ 阶的奇异值对角阵。则 $\Sigma=JD_n=D_mJ$。由半正定平方根的唯一性，$P=VD_nV^{\dagger}$，$Q=UD_mU^{\dagger}$。于是 $W=UJV^{\dagger}$ 满足 $A=WP=QW$。它把 $V$ 的前 $r$ 列组成的标准正交组映到 $U$ 的前 $r$ 列，后者张成 $\operatorname{im}A$。这一等距映射是唯一可能的选择，因为 $WP=A$ 且对应奇异值非零。余下各列张成核，规定像为零后 $W$ 唯一。

> 续见 proofs/dep.ln-polar-svd.2.md
