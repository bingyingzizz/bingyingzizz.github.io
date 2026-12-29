# Schur 三角化 $\Longrightarrow$ 谱定理（矩阵版）
`imp.spectral-matrix` · 推出 · strong 边 · 根 `../`

`thm.schur-triangularization` Schur 三角化 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 → `thm.spectral-matrix` 复正规矩阵谱定理

对 $T$ 的第 $(1,1)$ 元比较：$(T^{\dagger}T)_{11} = \sum_{j}|t_{j1}|^{2} = |t_{11}|^{2}$（第一列只有 $t_{11}$），$(TT^{\dagger})_{11} = \sum_{j}|t_{1j}|^{2}$；相等给出 $t_{12} = \cdots = t_{1n} = 0$。于是 $T = \operatorname{diag}(t_{11}, T_{1})$，$T_{1}$ 仍上三角且正规；对 $T_{1}$ 重复该论证，归纳得 $T$ 对角。故 $A = UTU^{\dagger}$ 酉可对角化。若 $T$ 的第 $i$ 个对角元为 $\lambda_i$、$U$ 的第 $i$ 列为 $u_i$，则按列展开这个乘积就得 $A=\sum_i\lambda_i u_i u_i^{\dagger}$。
