# 逐分量构造有限支撑的互逆映射
`imp.q20-tensor-preserves-direct-sums` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 → `prop.tensor-preserves-direct-sums` 张量积保持直和

**直和。** 第一变量的同构把 $(m_i)_i\otimes n$ 送到 $(m_i\otimes n)_i$。右侧支撑有限，且逐分量满足双加性与平衡性。记直和含入为 $\iota_i$，反向映射把 $(z_i)_i$ 送到有限和 $\sum_i(\iota_i\otimes 1_N)z_i$。两复合分别固定左侧纯张量和右侧每个分量中的纯张量。第二变量的同构把 $m\otimes(n_j)_j$ 送到 $(m\otimes n_j)_j$，逆映射为 $(z_j)_j\mapsto\sum_j(1_M\otimes\iota_j)z_j$，同样由有限支撑和逐分量计算验证。各公式与分量上的同态及另一因子的同态交换，故同构自然。

若两侧具有相容外侧作用，各分量映射的公式与该作用逐分量交换，故同构保持该作用。
