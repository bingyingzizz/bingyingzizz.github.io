# 将平衡映射线性延拓后对关系取商
`imp.balanced-tensor-universal` · 推出 · strong 边 · 根 `../`

`def.tensor-module` 张量积 + `prop.quotient-group-universal` 商群的泛性质 + `def.balanced-map` 平衡双加性映射 → `prop.balanced-tensor-universal` 平衡映射的万有性质

令 $F$ 和 $K$ 如张量积的定义。在自由阿贝尔群 $F$ 上令 $h_F(\sum_i a_i(m_i,n_i))=\sum_i a_iB(m_i,n_i)$。基坐标唯一，故这是群同态。双加性和平衡条件分别使三类关系生成元的像为零，于是 $K\subseteq\ker h_F$。因 $F$ 交换，$K$ 正规。由商群的泛性质，$h_F$ 唯一分解为 $F\to F/K\xrightarrow{h}P$。反向将群同态与纯张量映射复合就得到平衡双加性映射，两种构造互逆。

> 续见 proofs/imp.balanced-tensor-universal.2.md
