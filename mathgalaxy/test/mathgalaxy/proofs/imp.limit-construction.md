# 把锥的相容条件写成等化子
`imp.limit-construction` · 推出 · strong 边 · 根 `../`

`def.product` 积 / 余积 + `def.equalizer` 等化子 / 余等化子 + `def.limit` 极限/余极限 → `prop.limit-construction` 极限的构造

由积的泛性质，一族 $g_i:Y\to D(i)$ 唯一对应于 $g:Y\to P$。两张到 $Q$ 的映射相等当且仅当所有分量相等，故
$$pg=qg\quad\iff\quad g_j=D(\alpha)g_i\quad(\alpha:i\to j).$$
右侧正是锥条件。由等化子的泛性质，满足左侧条件的 $g$ 唯一分解为 $eh$，其中 $h:Y\to L$。取 $g=e$ 也说明各 $\pi_i e$ 组成锥。因此它是极限锥。

对偶地，$D(i)\to Y$ 的一族映射唯一确定 $\coprod_iD(i)\to Y$。后者与题设的平行对复合后相等当且仅当原族是余锥，故恰好经余等化子唯一分解。

> 续见 proofs/imp.limit-construction.2.md
