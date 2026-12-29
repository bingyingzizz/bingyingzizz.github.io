# 经张量幂商的泛性质
`imp.exterior-module-universal-and-operations` · 推出 · strong 边 · 根 `../`

`def.exterior-power-module` 交换环上模的外幂 + `def.tensor-module` 张量积 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.quotient-module-universal` 商模的泛性质 + `def.module-hom` 模同态 → `prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算

先由 `def.tensor-module` 归纳验证张量幂的泛性质。一次时为恒等映射。对多线性映射固定末变量，在前 $k-1$ 个变量上按归纳假设分解。得到的映射在纯张量上对末变量线性，故由纯张量生成性，在整个张量幂上都对末变量线性。再用一次二元张量积的泛性质即得分解，其唯一性也由纯张量生成性保证。于是每个交错映射唯一地经张量幂分解，且分解出的映射消去 $J_k$ 的每个生成元。由商的泛性质，它唯一地经 $\Lambda^kM$ 分解。反过来，线性映射与纯楔积映射复合给出交错映射。这两个构造互逆，并保

> 续见 proofs/imp.exterior-module-universal-and-operations.2.md
