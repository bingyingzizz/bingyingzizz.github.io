# 取张量丛的型别为零次逆变、一次协变
`imp.mf3-cotangent-chart` · 推出 · strong 边 · 根 `../`

`prop.tensor-bundle-smooth` 张量丛的换卡公式 + `def.cotangent-bundle` 余切丛 + `def.form-on-manifold` 微分形式 → `prop.cotangent-bundle-smooth` 余切丛的换卡公式

取 $(r,s)=(0,1)$，纤维正是切空间的对偶，张量积基就是坐标微分基。换卡时切向量列从 $v$ 变为 $Jv$，配对不变要求新分量列 $b$ 满足 $b^{\mathsf T}Jv=a^{\mathsf T}v$，即 $b=(J^{-1})^{\mathsf T}a$。张量丛命题给出光滑向量丛结构和分量判据。每个线性泛函都是一次交错型，故该判据恰是一形式的光滑性。
