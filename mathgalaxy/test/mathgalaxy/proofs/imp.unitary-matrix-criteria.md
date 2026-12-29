# 逐项读取列向量的内积
`imp.unitary-matrix-criteria` · 推出 · strong 边 · 根 `../`

`prop.finite-isometry` 有限维线性等距的判据 + `prop.finite-adjoint` 有限维伴随的存在唯一性 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.finite-dimensional-basis-count` 有限维空间中按个数判定基 → `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据

记第 $j$ 列为 $u_j$。第 $(i,j)$ 项是 $(U^{\dagger}U)_{ij}=\langle u_j,u_i\rangle$，所以 $U^{\dagger}U=I$ 恰好表示各列为标准正交组。标准正交组线性无关，方阵的列数等于空间维数，由有限维空间中按个数判定基的命题，各列成基。有限维伴随在标准正交基下由共轭转置表示，故有限维线性等距的判据把同一个等式转化为保持内积或逆等于共轭转置。
