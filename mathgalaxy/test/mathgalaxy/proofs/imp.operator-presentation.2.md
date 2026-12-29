# 先消去向量多项式中的变量，再作 Smith 变换
`imp.operator-presentation` · 推出 · strong 边 · 根 `../`

`thm.first-iso-module` 模的第一同构定理 + `thm.smith-normal-form` Smith 标准形 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 + `prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.operator-presentation` 算子模的表示矩阵与不变因子

多项式环是整环，由首一生成元定理每个非零理想都是主理想，零理想由零生成。故可用 Smith 标准形。右乘可逆矩阵不改变像，左乘可逆矩阵将像和环境自由模同时同构地变换，商模随之同构。因 $\det(xI-A)$ 是首一多项式，标准形没有零对角元。对角矩阵的商逐坐标为 $R/(d)$，单位对应的商为零，留下所列非常数因子。

> 续见 proofs/imp.operator-presentation.3.md
