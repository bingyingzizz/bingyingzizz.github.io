# 先在像上定义等距映射，再决定核上的取值
`imp.polar-decomposition` · 推出 · strong 边 · 根 `../`

`prop.positive-square-root` 半正定平方根的存在与唯一性 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `thm.vsbasis` 基扩充定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `thm.polar-decomposition` 极分解

$W^{\dagger}W$ 是到 $(\ker A)^\perp$ 的正交投影，因为 $W$ 在该空间保持内积而在核上为零。因此 $PW^{\dagger}W=W^{\dagger}WP=P$。矩阵 $WPW^{\dagger}$ 半正定，平方为 $WP^2W^{\dagger}=AA^{\dagger}$，由唯一性它就是 $Q$，故 $QW=WP$。

> 续见 proofs/imp.polar-decomposition.3.md
