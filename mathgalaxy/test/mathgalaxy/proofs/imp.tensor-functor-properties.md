# 合取五个按假设分立的张量运算律
`imp.tensor-functor-properties` · 推出 · strong 边 · 根 `../`

`prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `prop.tensor-unit` 张量积的左右单位同构 + `prop.tensor-associativity` 双模张量积的结合律 + `prop.tensor-symmetry` 交换环上张量积的对称律 → `prop.tensor-functor-properties` 张量积的函子性质

双函子性与逐变量加法性由 `prop.tensor-bifunctor`；任意小直和的自然同构由 `prop.tensor-preserves-direct-sums`；左右单位与自由模公式由 `prop.tensor-unit`。对所述相容双模，结合律由 `prop.tensor-associativity`；交换环上对称律由 `prop.tensor-symmetry`。分别核对各条的左、右作用与环的假设，即得题列五条。各证明在相应命题中独立保留。

> 结合律分两次使用万有性质，第一次固定一个变量，第二次检验剩下的平衡条件。
