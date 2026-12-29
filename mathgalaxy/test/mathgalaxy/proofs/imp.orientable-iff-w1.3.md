# 用转移矩阵的行列式符号识别定向障碍
`imp.orientable-iff-w1` · 推出 · strong 边 · 根 `../`

`def.stiefel-whitney-class` Stiefel–Whitney 类 + `def.transition-function` 转移函数 + `def.structure-group` 结构群 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.volume-form-orientation` 体积与定向 → `prop.orientable-iff-w1` 定向与 w1 消失

按双覆盖的 $H^1(-;\mathbb Z/2)$ 分类，类为零恰好能连续选取一张，即调整局部帧使所有行列式为正。取上述度量作 Gram–Schmidt 正交化，保向帧变为正向正交帧，换图属于 $\mathrm{SO}(k)$。此时各帧的对偶顶外积粘为非零截面；反之非零顶形式按取正值的帧指定定向。光滑情形可用光滑分割和正交化。切丛上坐标帧的转移正是换图的微分，故得到流形的判据。
