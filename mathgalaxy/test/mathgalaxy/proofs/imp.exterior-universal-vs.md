# 先通过张量幂，再通过商空间
`imp.exterior-universal-vs` · 推出 · strong 边 · 根 `../`

`thm.tensor-universal-property` 张量积的万有性质 + `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `thm.quotient-universal-vs` 商空间的万有性质 + `def.exterior-power` 外幂 → `prop.exterior-universal-vs` 外幂的万有性质与诱导映射

由张量积的万有性质，域上张量积与同一域上的模张量积有唯一保持纯张量的同构，逐次取张量积便识别张量幂；在两种模型中 $J_k$ 都由重复因子的纯张量张成，同构及其逆均保持这些关系，故由商空间的万有性质下降到相应外幂。应用 `prop.exterior-module-universal-and-operations`（令 $R=K$），其中模同态正是线性映射，得到交错多重线性映射的唯一分解及逐因子作用的诱导映射。零次按 $K$ 的恒等映射约定。
