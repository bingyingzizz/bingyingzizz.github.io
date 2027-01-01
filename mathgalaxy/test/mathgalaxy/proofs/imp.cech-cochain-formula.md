# 由自由对象泛性质展开上链
`imp.cech-cochain-formula` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.free-abelian-sheaf` 自由阿贝尔群层 + `def.topos` 拓扑斯 + `prop.associated-sheaf-finite-limits` 关联层函子保持已有的有限极限 + `prop.associated-sheaf-sections` 关联层表示截面 → `prop.cech-cochain-formula` Čech 上链的具体公式

由 `def.topos`，余积在拉回下保持。依次对各因子展开余积，再由 `prop.associated-sheaf-finite-limits`，关联层函子保持这里已存在的有限纤维积，得到
$$P_n\cong\coprod_{i_0,\ldots,i_n}h_{X_{i_0}\times_X\cdots\times_X X_{i_n}}^\sharp.$$
由 `def.free-abelian-sheaf`，从 $\mathbb Z[P_n]$ 到 $M$ 的群同态对应从 $P_n$ 到 $M$ 底集合层的态射。按余积的泛性质，后者就是从各个余积项出发的态射族。由 `prop.associated-sheaf-sections`，各分量自然识别为 $M$ 在相应纤维积上的截面，加法逐分量计算。省略一个因子的面映射经预合成给出相应投影的拉回，交错求和便是 

> 续见 proofs/imp.cech-cochain-formula.2.md
