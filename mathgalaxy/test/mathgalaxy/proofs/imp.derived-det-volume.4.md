# 拉回标准体积形式并换元
`imp.derived-det-volume` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.integral-form` 形式的积分 + `def.volume-density` 体积密度 + `prop.det-invertible` 行列式非零与可逆性 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.determinant-volume` 行列式与体积缩放

$$\operatorname{vol}(A(U))=\operatorname{sgn}(\det A)\det(A)\operatorname{vol}(U)=|\det A|\operatorname{vol}(U).$$
这里 $\operatorname{sgn}(\det A)$ 是非零实数的正负号（正数取 $1$、负数取 $-1$），不是置换符号。取 $U$ 为单位立方体的内部（边界零测），即得 $|\det A|$ 是 $A$ 把单位立方体拉成的平行体的体积，符号记录 $A$ 是否保向。若矩阵奇异，像

> 续见 proofs/imp.derived-det-volume.5.md
