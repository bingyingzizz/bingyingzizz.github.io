# 拉回标准体积形式并换元
`imp.derived-det-volume` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.change-of-variables-manifold` 流形上的换元公式 + `thm.det-exists-unique` 行列式的存在唯一性 + `def.integral-form` 形式的积分 + `def.volume-density` 体积密度 + `prop.det-invertible` 行列式非零与可逆性 + `def.lebesgue-measure-euclidean` 欧氏空间的 Lebesgue 测度 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.determinant-volume` 行列式与体积缩放

**第二步：在开集之间换元。** 对微分同胚 $A:U\to A(U)$ 应用 `thm.change-of-variables-manifold`。像集有界，故其上标准体积形式光滑且绝对可积。保向时积分不变，反向时变号。按标准定向，标准体积形式的积分就是 Lebesgue 体积（`def.integral-form`、`def.volume-density`），故由第一步得


> 续见 proofs/imp.derived-det-volume.4.md
